import { useRef, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import AddressForm from "../components/AddressForm";
import ProductImage from "../components/common/ProductImage";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useOrders } from "../context/OrderContext";
import { useToast } from "../context/ToastContext";
import { calcTotals } from "../utils/calculations";
import { isServiceable } from "../utils/delivery";
import { formatINR } from "../utils/format";
import { productImage } from "../utils/images";
import { processPayment, validatePayment } from "../utils/payment";
import { POINTS_PER_RUPEE, REDEEM_CAP, pointsEarned } from "../utils/rewards";

const groupCard = (v) => v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();

// Checkout: pick an address, choose a SIMULATED payment method, place the order.
export default function Checkout() {
  const { user, addAddress } = useAuth();
  const cart = useCart(); const orders = useOrders(); const toast = useToast(); const nav = useNavigate();
  const addrs = user.addresses;
  const [addrId, setAddrId] = useState(() => (addrs.find((a) => a.isDefault) || addrs[0])?.id || null);
  const [adding, setAdding] = useState(!addrs.length);
  const [method, setMethod] = useState("upi");
  const [pay, setPay] = useState({ upi: "", number: "", name: "", expiry: "", cvv: "" });
  const [errs, setErrs] = useState({});
  const [redeem, setRedeem] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const done = useRef(false);

  if (!cart.lines.length && !done.current) return <Navigate to="/cart" replace />;

  const base = cart.totals.subtotal - cart.totals.couponDiscount;
  const maxRs = Math.floor(base * REDEEM_CAP);
  const pointsRedeemed = redeem ? Math.min(Math.floor(user.points / POINTS_PER_RUPEE), maxRs) * POINTS_PER_RUPEE : 0;
  const t = calcTotals(cart.lines, cart.coupon, { tier: cart.tier, pointsRedeemed, coupons: cart.coupons });
  const addr = addrs.find((a) => a.id === addrId);
  const serviceable = addr ? isServiceable(addr.city, addr.pin) : false;
  const outOfStock = cart.lines.filter((l) => l.product.stock < l.qty);
  const setP = (k, fmt = (v) => v) => (e) => setPay((s) => ({ ...s, [k]: fmt(e.target.value) }));

  const place = async () => {
    if (busy) return;
    setMsg("");
    if (!addr) return setMsg("Please choose or add a delivery address.");
    if (!serviceable) return setMsg("We can't deliver to this address in the demo. Choose a Hyderabad (500xxx) address.");
    if (outOfStock.length) return setMsg(`${outOfStock[0].product.name} has only ${outOfStock[0].product.stock} left. Update your cart.`);
    const e = validatePayment(method, pay);
    setErrs(e);
    if (Object.keys(e).length) return;
    setBusy(true);
    const r = await processPayment(method, pay);
    if (!r.ok) { setBusy(false); return setMsg(r.msg + " Try another method."); }
    const { id, isDefault, ...address } = addr;
    const res = orders.placeOrder({
      user, lines: cart.lines, totals: t, coupon: cart.coupon, address, pointsRedeemed,
      payment: { method, status: r.status, ref: r.ref, last4: r.last4, upi: method === "upi" ? pay.upi.trim() : undefined },
    });
    if (!res.ok) { setBusy(false); return setMsg(res.msg); }
    done.current = true;
    nav(`/order/${res.order.id}/confirmed`, { replace: true });
    cart.clear();
    toast("Order placed successfully!");
  };

  const fieldErr = (k) => errs[k] && <small className="err-txt">{errs[k]}</small>;
  const methods = [["upi", "bi-phone", "UPI"], ["card", "bi-credit-card", "Credit / Debit card"], ["cod", "bi-cash-coin", "Cash on delivery"]];

  return (
    <>
      <h1 className="page-title">Checkout</h1>
      <div className="cart-layout">
        <div className="co-steps">
          <section className="co-card">
            <h2><span className="step-n">1</span> Delivery address</h2>
            {addrs.map((a) => (
              <label key={a.id} className={`addr-opt ${a.id === addrId ? "on" : ""}`}>
                <input type="radio" name="addr" checked={a.id === addrId} onChange={() => { setAddrId(a.id); setAdding(false); }} />
                <span><b>{a.label}</b> · {a.name} · {a.phone}{a.isDefault && <em className="chip">Default</em>}<br /><small className="muted">{a.line1}, {a.area}, {a.city} {a.pin}</small>
                  {!isServiceable(a.city, a.pin) && <small className="err-txt"><br />Not serviceable in this demo</small>}</span>
              </label>
            ))}
            {adding ? (
              <AddressForm onSave={(a) => { const id = addAddress(a); setAddrId(id); setAdding(false); toast("Address saved"); }} onCancel={addrs.length ? () => setAdding(false) : undefined} />
            ) : <button className="btn-ghost" onClick={() => setAdding(true)}><i className="bi bi-plus-lg" /> Add new address</button>}
          </section>

          <section className="co-card">
            <h2><span className="step-n">2</span> Payment <small className="muted">(simulated, no real money moves)</small></h2>
            <div className="pay-tabs" role="radiogroup" aria-label="Payment method">
              {methods.map(([k, ico, label]) => (
                <button key={k} type="button" role="radio" aria-checked={method === k} className={method === k ? "on" : ""} onClick={() => { setMethod(k); setErrs({}); setMsg(""); }}><i className={`bi ${ico}`} /> {label}</button>
              ))}
            </div>
            {method === "upi" && (
              <label className={`fld ${errs.upi ? "bad" : ""}`}>UPI ID<input value={pay.upi} onChange={setP("upi")} placeholder="name@bank" autoComplete="off" />{fieldErr("upi")}<small className="muted">Test: demo@upi succeeds, fail@upi is declined.</small></label>
            )}
            {method === "card" && (
              <div className="grid2">
                <label className={`fld ${errs.number ? "bad" : ""}`}>Card number<input value={pay.number} onChange={setP("number", groupCard)} inputMode="numeric" placeholder="4111 1111 1111 1111" autoComplete="off" />{fieldErr("number")}</label>
                <label className={`fld ${errs.name ? "bad" : ""}`}>Name on card<input value={pay.name} onChange={setP("name")} autoComplete="off" />{fieldErr("name")}</label>
                <label className={`fld ${errs.expiry ? "bad" : ""}`}>Expiry (MM/YY)<input value={pay.expiry} onChange={setP("expiry")} placeholder="12/30" maxLength={5} autoComplete="off" />{fieldErr("expiry")}</label>
                <label className={`fld ${errs.cvv ? "bad" : ""}`}>CVV<input value={pay.cvv} onChange={setP("cvv", (v) => v.replace(/\D/g, "").slice(0, 4))} inputMode="numeric" type="password" autoComplete="off" />{fieldErr("cvv")}</label>
                <small className="muted">Test: 4111 1111 1111 1111 succeeds, 4000 0000 0000 0002 is declined. Only the last 4 digits are kept.</small>
              </div>
            )}
            {method === "cod" && <p className="note-bar">Pay {formatINR(t.total)} in cash or UPI to the delivery partner.</p>}
          </section>
        </div>

        <aside className="bill">
          <h3>Order summary</h3>
          <div className="mini-items">
            {cart.lines.map((l) => (
              <div key={l.product.id} className="mini-item"><div className="mi-img"><ProductImage src={productImage(l.product)} alt={l.product.name} label={l.product.name} /></div><span>{l.product.name} <small className="muted">× {l.qty}</small></span><b>{formatINR(l.product.price * l.qty)}</b></div>
            ))}
          </div>
          {cart.coupon && <p className="ok-txt">Coupon {cart.coupon} applied</p>}
          {user.points >= POINTS_PER_RUPEE && maxRs > 0 && (
            <label className="chk"><input type="checkbox" checked={redeem} onChange={(e) => setRedeem(e.target.checked)} /> Use {Math.min(Math.floor(user.points / POINTS_PER_RUPEE), maxRs) * POINTS_PER_RUPEE} reward points (−{formatINR(Math.min(Math.floor(user.points / POINTS_PER_RUPEE), maxRs))})</label>
          )}
          <dl>
            <div><dt>Items total</dt><dd>{formatINR(t.subtotal)}</dd></div>
            {t.couponDiscount > 0 && <div className="green"><dt>Coupon discount</dt><dd>−{formatINR(t.couponDiscount)}</dd></div>}
            {t.pointsDiscount > 0 && <div className="green"><dt>Reward points</dt><dd>−{formatINR(t.pointsDiscount)}</dd></div>}
            <div><dt>Delivery fee ({cart.tier.name})</dt><dd>{t.delivery ? formatINR(t.delivery) : "FREE"}</dd></div>
            <div><dt>Handling fee</dt><dd>{formatINR(t.handling)}</dd></div>
            <div className="grand"><dt>To pay</dt><dd>{formatINR(t.total)}</dd></div>
          </dl>
          <small className="muted">You will earn {pointsEarned(t.total)} reward points.</small>
          {outOfStock.length > 0 && <p className="err-txt">{outOfStock[0].product.name} is low on stock. <Link to="/cart">Edit cart</Link></p>}
          {msg && <p className="err-txt" role="alert">{msg}</p>}
          <button className="btn-brand wide" onClick={place} disabled={busy}>{busy ? <><span className="spin" /> Processing payment…</> : method === "cod" ? `Place order · ${formatINR(t.total)}` : `Pay ${formatINR(t.total)}`}</button>
        </aside>
      </div>
    </>
  );
}
