import { Link } from "react-router-dom";
import Logo from "./Logo";
import { useStore } from "../context/StoreContext";

export default function Footer() {
  const { categories } = useStore();
  return (
    <footer className="footer">
      <div className="container-elite">
        <div className="footer-grid">
          <div>
            <Logo light />
            <p className="foot-about">EliteMart is a demo quick-commerce store. Orders, payments and delivery are simulated in your browser.</p>
            <div className="social">
              {[["facebook", "https://facebook.com"], ["instagram", "https://instagram.com"], ["twitter-x", "https://x.com"], ["youtube", "https://youtube.com"]].map(([n, u]) => (
                <a key={n} href={u} target="_blank" rel="noopener noreferrer" aria-label={n}><i className={`bi bi-${n}`} /></a>
              ))}
            </div>
          </div>
          <div><h4>Quick Links</h4><ul><li><Link to="/">Home</Link></li><li><Link to="/categories">All Categories</Link></li><li><Link to="/offers">Offers</Link></li><li><Link to="/cart">Cart</Link></li><li><Link to="/wishlist">Wishlist</Link></li></ul></div>
          <div><h4>Categories</h4><ul>{categories.slice(0, 6).map((c) => <li key={c.slug}><Link to={`/category/${c.slug}`}>{c.name}</Link></li>)}</ul></div>
          <div><h4>Support</h4><ul><li><Link to="/policy/terms">Terms &amp; Conditions</Link></li><li><Link to="/policy/privacy">Privacy Policy</Link></li><li><Link to="/policy/refund">Refund Policy</Link></li><li><a href="mailto:support@elitemart.demo">support@elitemart.demo</a></li><li>Hyderabad, India (demo)</li></ul></div>
        </div>
        <div className="footer-bottom">© {new Date().getFullYear()} EliteMart. Academic demo project, not a real store.</div>
      </div>
    </footer>
  );
}
