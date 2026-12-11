import { NavLink, Outlet, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Logo from "../../components/Logo";

const NAV = [["", "bi-speedometer2", "Dashboard", true], ["products", "bi-box-seam", "Products"], ["categories", "bi-grid", "Categories"], ["inventory", "bi-clipboard-data", "Inventory & expiry"], ["orders", "bi-receipt", "Orders"], ["customers", "bi-people", "Customers"], ["coupons", "bi-tag", "Coupons"], ["suppliers", "bi-truck", "Suppliers"], ["pos", "bi-calculator", "POS billing"], ["reports", "bi-graph-up", "Sales reports"]];
export default function AdminLayout() {
  const { user, logout } = useAuth();
  return (
    <div className="adm">
      <aside className="adm-side">
        <div className="adm-brand"><Logo /><small>Admin</small></div>
        <nav>{NAV.map(([to, ico, label, end]) => <NavLink key={to} to={`/admin/${to}`} end={end}><i className={`bi ${ico}`} /> <span>{label}</span></NavLink>)}</nav>
        <div className="adm-foot"><small>{user.name}</small><Link to="/">View store</Link><button onClick={logout}>Log out</button></div>
      </aside>
      <main className="adm-main"><Outlet /></main>
    </div>
  );
}
