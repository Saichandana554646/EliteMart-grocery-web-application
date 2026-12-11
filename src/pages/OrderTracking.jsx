import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ProductImage from "../components/common/ProductImage";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useOrders } from "../context/OrderContext";
import { useProducts } from "../context/ProductContext";
import { useToast } from "../context/ToastContext";
import { formatDate, formatINR } from "../utils/format";
import { METHOD_LABEL } from "../utils/payment";
import { STAGES, canCancel, effectiveStatus, stageIndex } from "../utils/orders";

export default function OrderTracking() {
  const { id } = useParams(); const { user, isAdmin } = useAuth(); const { getOrder, cancelOrder } = useOrders();
  const cart = useCart(); const { getById } = useProducts(); const toast = useToast();
  const [now, setNow] = useState(Date.now()); const [asking, setAsking] = useState(false);
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 5000); return () => clearInterval(t); }, []);

  const o = getOrder(id);
  if (!o || (o.userId !== user.id && !isAdmin)) return <div className="empty-state"><h1>Order not found</h1><Link className="btn-brand" to="/orders">My orders</Link></div>;
  const status = effectiveStatus(o, now); const idx = stageIndex(status);
  const reorder = () => {
    let added = 0;
    o.items.forEach((i) => { const p = getById(i.id); if (p && p.stock > 0) { cart.add(i.id, Math.min(i.qty, p.stock)); added++; } });
    toast(added ? `${added} item(s) added to cart` : "Those items are out of stock", added ? "ok" : "err");
  };

  return (
    <>
      <h1 className="page-title">Order {o.id}</h1>
      <p className="muted">Placed {formatDate(o.createdAt)}</p>
      <div className="co-card">
        {status === "cancelled" ? (
          <p className="err-txt"><i className="bi bi-x-circle-fill" /> This order was cancelled{o.cancelledAt ? ` on ${formatDate(o.cancelledAt)}` : ""}. Items were returned to stock and points adjusted.</p>
        ) : (
          <ol className="track" aria-label="Order progress">
            {STAGES.map((s, i) => (
              <li key={s.key} className={i < idx ? "done" : i === idx ? "now" : ""} aria-current={i === idx ? "step" : undefined}><i className={`bi ${s.icon}`} /><span>{s.label}</span></li>
            ))}
          </ol>
        )}
        <p className="muted">Status is simulated from time since you ordered (demo only) and refreshes automatically.</p>
      </div>
      <div className="co-card">
        <h2>Items</h2>
        <div className="mini-items">{o.items.map((i) => <div key={i.id} className="mini-item"><div className="mi-img"><ProductImage src={i.image} alt={i.name} label={i.name} /></div><span>{i.name} <small className="muted">{i.unit} × {i.qty}</small></span><b>{formatINR(i.price * i.qty)}</b></div>)}</div>
        <div className="kv"><span>Items total</span><b>{formatINR(o.totals.subtotal)}</b></div>
        {o.totals.couponDiscount > 0 && <div className="kv"><span>Coupon {o.coupon}</span><b>−{formatINR(o.totals.couponDiscount)}</b></div>}
        {o.totals.pointsDiscount > 0 && <div className="kv"><span>Reward points</span><b>−{formatINR(o.totals.pointsDiscount)}</b></div>}
        <div className="kv"><span>Delivery + handling</span><b>{formatINR(o.totals.delivery + o.totals.handling)}</b></div>
        <div className="kv grand"><span>Total</span><b>{formatINR(o.totals.total)}</b></div>
        <div className="kv"><span>Payment</span><b>{METHOD_LABEL[o.payment.method]} · {o.payment.status}</b></div>
        <div className="kv"><span>Deliver to</span><b>{o.address.name}, {o.address.line1}, {o.address.area}, {o.address.city} {o.address.pin}</b></div>
        <div className="row-gap">
          <button className="btn-navy" onClick={reorder}><i className="bi bi-arrow-repeat" /> Reorder</button>
          {canCancel({ ...o, adminStatus: o.adminStatus }) && status !== "cancelled" && (asking
            ? <><span className="err-txt">Cancel this order?</span><button className="btn-ghost" onClick={() => { const r = cancelOrder(o.id); toast(r.ok ? "Order cancelled" : r.msg, r.ok ? "ok" : "err"); setAsking(false); }}>Yes, cancel</button><button className="btn-ghost" onClick={() => setAsking(false)}>Keep order</button></>
            : <button className="btn-ghost" onClick={() => setAsking(true)}>Cancel order</button>)}
          <Link className="btn-ghost" to="/orders">All orders</Link>
        </div>
      </div>
    </>
  );
}
