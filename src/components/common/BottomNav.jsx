import { NavLink } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";

// Mobile-only bottom navigation.
export default function BottomNav() {
  const { totals } = useCart();
  const { user, isAdmin } = useAuth();
  const item = (to, icon, label, end) => <NavLink to={to} end={end}><i className={`bi ${icon}`} /><span>{label}</span></NavLink>;
  return (
    <nav className="bottomnav" aria-label="Quick navigation">
      {item("/", "bi-house", "Home", true)}
      {item("/categories", "bi-grid", "Categories")}
      <NavLink to="/cart"><i className="bi bi-bag" />{totals.count > 0 && <em className="badge-n">{totals.count}</em>}<span>Cart</span></NavLink>
      {item("/wishlist", "bi-heart", "Wishlist")}
      {item(user ? (isAdmin ? "/admin" : "/account") : "/login", "bi-person", "Account")}
    </nav>
  );
}
