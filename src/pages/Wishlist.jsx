import { Link } from "react-router-dom";
import ProductCard from "../components/common/ProductCard";
import { useProducts } from "../context/ProductContext";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";

export default function Wishlist() {
  const { getById } = useProducts(); const wish = useWishlist(); const cart = useCart(); const toast = useToast();
  const items = wish.ids.map(getById).filter(Boolean);
  const moveAll = () => { items.filter((p) => p.stock > 0).forEach((p) => { cart.add(p.id); wish.remove(p.id); }); toast("Available items moved to cart"); };

  if (!items.length) return <div className="empty-state"><i className="bi bi-heart big-ico" /><h1>Your wishlist is empty</h1><p>Tap the heart on any product to save it here.</p><Link className="btn-brand" to="/categories">Explore products</Link></div>;
  return (
    <>
      <div className="list-head"><h1 className="page-title">My Wishlist <small className="muted">({items.length})</small></h1><button className="btn-brand" onClick={moveAll}>Move all to cart</button></div>
      <div className="pgrid">{items.map((p) => <ProductCard key={p.id} product={p} />)}</div>
    </>
  );
}
