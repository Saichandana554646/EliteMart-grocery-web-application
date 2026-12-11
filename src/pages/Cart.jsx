import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ProductImage from "../components/common/ProductImage";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useToast } from "../context/ToastContext";
import { formatINR } from "../utils/format";
import { productImage } from "../utils/images";

export default function Cart() {
  const cart = useCart(); const wish = useWishlist(); const toast = useToast(); const nav = useNavigate();
  const [code, setCode] = useState("");
  const [msg, setMsg] = useState(null);
  const t = cart.totals;

  if (!cart.lines.length) {
    return (
      <div className="empty-state"><i className="bi bi-bag-x big-ico" /><h1>Your cart is empty</h1><p>Add fresh groceries and essentials to get started.</p><Link className="btn-brand" to="/categories">Start shopping</Link></div>
    );
  }
  const apply = (e) => { e.preventDefault(); const r = cart.applyCoupon(code); setMsg(r); if (r.ok) { toast(r.msg); setCode(""); } };
  const moveToWishlist = (l) => { if (!wish.has(l.product.id)) wish.toggle(l.product.id); cart.remove(l.product.id); toast("Moved to wishlist"); };

  return (
    <>
      <h1 className="page-title">My Cart <small className="muted">({t.count} items)</small></h1>
      <div className="cart-layout">
        <div className="cart-lines">
          {t.delivery > 0 && <div className="note-bar">Add ₹{t.freeAbove - t.subtotal} more for free delivery</div>}
          {cart.lines.map((l) => (
            <div className="cart-line" key={l.product.id}>
              <Link to={`/product/${l.product.id}`} className="cl-img"><ProductImage src={productImage(l.product)} alt={l.product.name} label={l.product.name} /></Link>
              <div className="cl-info">
                <Link to={`/product/${l.product.id}`}><strong>{l.product.name}</strong></Link>
                <span className="muted">{l.product.unit}</span>
                <div className="cl-actions"><button onClick={() => moveToWishlist(l)}>Move to wishlist</button><button onClick={() => { cart.remove(l.product.id); toast("Item removed"); }}>Remove</button></div>
              </div>
              <div className="stepper"><button aria-label="Decrease" onClick={() => cart.setQty(l.product.id, l.qty - 1)}>−</button><span>{l.qty}</span><button aria-label="Increase" onClick={() => cart.setQty(l.product.id, l.qty + 1)}>+</button></div>
              <b className="cl-total">{formatINR(l.product.price * l.qty)}</b>
            </div>
          ))}
          <Link className="btn-ghost" to="/categories">Continue shopping</Link>
        </div>
        <aside className="bill">
          <h3>Bill details</h3>
          <form className="coupon" onSubmit={apply}>
            <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Coupon code" aria-label="Coupon code" />
            <button className="btn-navy" type="submit">Apply</button>
          </form>
          {msg && <p className={msg.ok ? "ok-txt" : "err-txt"} role="status">{msg.msg}</p>}
          {cart.coupon && <p className="ok-txt">Applied: <b>{cart.coupon}</b> <button className="link-btn" onClick={cart.removeCoupon}>Remove</button></p>}
          <small className="muted">Try {cart.coupons.filter((c) => c.active).map((c) => c.code).join(" or ")}</small>
          <dl>
            <div><dt>Items total</dt><dd>{formatINR(t.subtotal)}</dd></div>
            {t.savings > 0 && <div className="green"><dt>You save</dt><dd>{formatINR(t.savings)}</dd></div>}
            {t.couponDiscount > 0 && <div className="green"><dt>Coupon discount</dt><dd>−{formatINR(t.couponDiscount)}</dd></div>}
            <div><dt>Delivery fee</dt><dd>{t.delivery ? formatINR(t.delivery) : "FREE"}</dd></div>
            <div><dt>Handling fee</dt><dd>{formatINR(t.handling)}</dd></div>
            <div className="grand"><dt>Grand total</dt><dd>{formatINR(t.total)}</dd></div>
          </dl>
          <button className="btn-brand wide" onClick={() => nav("/checkout")}>Proceed to Checkout</button>
        </aside>
      </div>
    </>
  );
}
