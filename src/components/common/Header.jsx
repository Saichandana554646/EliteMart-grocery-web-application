import { useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Logo from "../Logo";
import SearchBar from "./SearchBar";
import { useStore } from "../../context/StoreContext";
import { useLocation2 } from "../../context/LocationContext";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import { useAuth } from "../../context/AuthContext";

export default function Header() {
  const { categories } = useStore();
  const { current, serviceable, openModal } = useLocation2();
  const { totals } = useCart();
  const wish = useWishlist();
  const { user, isAdmin, logout } = useAuth();
  const { pathname } = useLocation();

  useEffect(() => { document.body.classList.remove("no-scroll"); }, [pathname]);

  return (
    <header className="hdr">
      <div className="container-elite hdr-main">
        <Logo />
        <button className="loc-btn" onClick={openModal} aria-label="Change delivery location">
          <b><i className="bi bi-lightning-charge-fill" /> Delivery in 30 minutes</b>
          <span>{current?.area}, {current?.city} {serviceable ? "" : "(not serviceable)"} <i className="bi bi-chevron-down" /></span>
        </button>
        <div className="hdr-search"><SearchBar /></div>
        <nav className="hdr-actions" aria-label="Account">
          <Link to={user ? (isAdmin ? "/admin" : "/account") : "/login"} className="hdr-link"><i className="bi bi-person" /> <span>{user ? user.name.split(" ")[0] : "Login"}</span></Link>
          {user && !isAdmin && <NavLink to="/orders" className="hdr-link" aria-label="My orders"><i className="bi bi-receipt" /></NavLink>}
          {user && <button className="hdr-link hdr-out" onClick={logout} aria-label="Log out"><i className="bi bi-box-arrow-right" /></button>}
          <NavLink to="/wishlist" className="hdr-link" aria-label="Wishlist"><i className="bi bi-heart" />{wish.ids.length > 0 && <em className="badge-n">{wish.ids.length}</em>}</NavLink>
          <NavLink to="/cart" className="cart-btn" aria-label={`Cart, ${totals.count} items`}>
            <i className="bi bi-bag" /> <span>My Cart</span>
            {totals.count > 0 && <em key={totals.count} className="badge-n pop">{totals.count}</em>}
          </NavLink>
        </nav>
      </div>
      <div className="mobile-loc"><button className="loc-btn" onClick={openModal}><b><i className="bi bi-lightning-charge-fill" /> 30 minutes</b><span>{current?.area}, {current?.city} <i className="bi bi-chevron-down" /></span></button></div>
      <div className="mobile-search container-elite"><SearchBar /></div>
      <nav className="catstrip" aria-label="Categories">
        <div className="container-elite catstrip-in">
          <NavLink to="/categories" end>All</NavLink>
          {categories.map((c) => <NavLink key={c.slug} to={`/category/${c.slug}`}>{c.name}</NavLink>)}
        </div>
      </nav>
    </header>
  );
}
