import { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import ProductImage from "../components/common/ProductImage";
import ProductRow from "../components/common/ProductRow";
import { useProducts } from "../context/ProductContext";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useToast } from "../context/ToastContext";
import { useStore } from "../context/StoreContext";
import { formatINR } from "../utils/format";
import { productImage } from "../utils/images";
import NotFound from "./NotFound";

const REVIEWS = [["Ananya R.", 5, "Fresh and well packed. Reached quickly."], ["Karthik S.", 4, "Good quality for the price. Will order again."], ["Meera P.", 4, "Packaging was neat and the product matched the photo."]];

export default function ProductDetails() {
  const { getCategory } = useStore();
  const { id } = useParams();
  const { products, getById, markViewed } = useProducts();
  const cart = useCart(); const wish = useWishlist(); const toast = useToast(); const nav = useNavigate();
  const p = getById(id);

  useEffect(() => { if (p) markViewed(p.id); }, [p?.id]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!p) return <NotFound />;

  const cat = getCategory(p.category);
  const out = p.stock <= 0;
  const related = products.filter((x) => x.category === p.category && x.id !== p.id && x.stock > 0).slice(0, 8);
  const liked = wish.has(p.id);
  const inCart = cart.qtyOf(p.id);
  const maxQty = Math.min(20, p.stock);
  const add = () => { cart.add(p.id, 1); toast(`${p.name} added to cart`); };

  return (
    <>
      <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link> / <Link to={`/category/${p.category}`}>{cat?.name}</Link> / {p.name}</nav>
      <div className="detail">
        <div className="detail-img"><ProductImage src={productImage(p)} alt={p.name} label={p.name} /></div>
        <div className="detail-info">
          <span className="muted">{p.brand}</span>
          <h1>{p.name}</h1>
          <p className="muted">{p.unit} · <i className="bi bi-star-fill" /> {p.rating} rating</p>
          <div className="price-line"><strong>{formatINR(p.price)}</strong>{p.discount > 0 && <><s>{formatINR(p.originalPrice)}</s><span className="pcard-off inline">{p.discount}% OFF</span></>}</div>
          <p className={out ? "oos" : "ok-txt"}>{out ? "Out of stock" : p.stock < 10 ? `Only ${p.stock} left` : "In stock"}</p>
          <p><i className="bi bi-lightning-charge-fill brand-ico" /> Estimated delivery in 30 minutes (simulated)</p>
          {!out && (
            <div className="buy-row">
              {inCart === 0 ? (
                <button className="btn-brand" onClick={add}><i className="bi bi-bag-plus" /> Add to Cart</button>
              ) : (
                <>
                  <div className="stepper lg" aria-label="Quantity in cart"><button aria-label="Decrease" onClick={() => cart.setQty(p.id, inCart - 1)}>−</button><span>{inCart}</span><button aria-label="Increase" onClick={() => cart.setQty(p.id, Math.min(maxQty, inCart + 1))}>+</button></div>
                  <Link className="btn-brand" to="/cart"><i className="bi bi-bag-check" /> Go to Cart</Link>
                </>
              )}
              <button className="btn-navy" onClick={() => { if (inCart === 0) cart.add(p.id, 1); nav("/cart"); }}>Buy Now</button>
            </div>
          )}
          <button className="btn-ghost" onClick={() => { wish.toggle(p.id); toast(liked ? "Removed from wishlist" : "Saved to wishlist"); }}><i className={`bi ${liked ? "bi-heart-fill" : "bi-heart"}`} /> {liked ? "In wishlist" : "Add to wishlist"}</button>
          <h3>About this product</h3><p>{p.description}</p>
          <table className="info-table"><tbody>
            <tr><th>Brand</th><td>{p.brand}</td></tr><tr><th>Pack size</th><td>{p.unit}</td></tr><tr><th>Category</th><td>{cat?.name}</td></tr><tr><th>MRP</th><td>{formatINR(p.originalPrice)}</td></tr>
          </tbody></table>
        </div>
      </div>
      <section className="section"><h2>Customer reviews <small className="muted">(sample reviews)</small></h2>
        <div className="reviews">{REVIEWS.map(([n, r, t]) => <div key={n} className="review"><strong>{n}</strong><span className="stars">{"★".repeat(r)}{"☆".repeat(5 - r)}</span><p>{t}</p></div>)}</div></section>
      <ProductRow title="Related products" products={related} to={`/category/${p.category}`} />
    </>
  );
}
