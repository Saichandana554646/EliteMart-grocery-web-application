import { Link } from "react-router-dom";
import ProductImage from "./ProductImage";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import { useToast } from "../../context/ToastContext";
import { formatINR } from "../../utils/format";
import { productImage } from "../../utils/images";

export default function ProductCard({ product: p }) {
  const cart = useCart();
  const wish = useWishlist();
  const toast = useToast();
  const qty = cart.qtyOf(p.id);
  const out = p.stock <= 0;

  const add = () => { cart.add(p.id); toast(`${p.name} added to cart`); };
  const liked = wish.has(p.id);

  return (
    <article className="pcard">
      {p.discount > 0 && <span className="pcard-off">{p.discount}% OFF</span>}
      <button className={`pcard-heart ${liked ? "on" : ""}`} aria-label={liked ? "Remove from wishlist" : "Add to wishlist"} aria-pressed={liked}
        onClick={() => { wish.toggle(p.id); toast(liked ? "Removed from wishlist" : "Saved to wishlist"); }}>
        <i className={`bi ${liked ? "bi-heart-fill" : "bi-heart"}`} />
      </button>
      <Link to={`/product/${p.id}`} className="pcard-img"><ProductImage src={productImage(p)} alt={p.name} label={p.name} /></Link>
      <div className="pcard-body">
        <span className="pcard-time"><i className="bi bi-lightning-charge-fill" /> 30 MINS</span>
        <span className="pcard-brand">{p.brand}</span>
        <Link to={`/product/${p.id}`} className="pcard-name">{p.name}</Link>
        <span className="pcard-unit">{p.unit} · <i className="bi bi-star-fill" /> {p.rating}</span>
        {!out && p.stock < 10 && <span className="low">Only {p.stock} left</span>}
        <div className="pcard-foot">
          <div><strong>{formatINR(p.price)}</strong>{p.discount > 0 && <s>{formatINR(p.originalPrice)}</s>}</div>
          {out ? <span className="oos">Out of stock</span> : qty === 0 ? (
            <button className="add-btn" onClick={add}>ADD</button>
          ) : (
            <div className="stepper" aria-label="Quantity">
              <button aria-label="Decrease" onClick={() => cart.setQty(p.id, qty - 1)}>−</button>
              <span key={qty} className="pop">{qty}</span>
              <button aria-label="Increase" onClick={() => cart.setQty(p.id, qty + 1)}>+</button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
