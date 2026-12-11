import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useOrders } from "../../context/OrderContext";
import { useProducts } from "../../context/ProductContext";
import { effectiveStatus, statusLabel } from "../../utils/orders";
import { formatDate, formatINR } from "../../utils/format";
import { LOW_STOCK, dayKey, daysUntil, lastDays, live } from "./helpers";

export default function Dashboard() {
  const { orders } = useOrders(); const { products } = useProducts(); const { users } = useAuth();
  const ok = live(orders); const today = dayKey(new Date().toISOString());
  const revenue = ok.reduce((s, o) => s + o.totals.total, 0);
  const todayRev = ok.filter((o) => dayKey(o.createdAt) === today).reduce((s, o) => s + o.totals.total, 0);
  const pending = orders.filter((o) => !["delivered", "cancelled"].includes(effectiveStatus(o))).length;
  const low = products.filter((p) => p.stock <= LOW_STOCK).length;
  const expiring = products.filter((p) => { const d = daysUntil(p.expiry); return d !== null && d <= 30; }).length;
  const days = lastDays(14); const perDay = days.map((d) => ok.filter((o) => dayKey(o.createdAt) === d).reduce((s, o) => s + o.totals.total, 0)); const max = Math.max(1, ...perDay);
  const sold = {}; ok.forEach((o) => o.items.forEach((i) => { const r = (sold[i.id] ||= { name: i.name, qty: 0, rev: 0 }); r.qty += i.qty; r.rev += i.qty * i.price; }));
  const top = Object.values(sold).sort((a, b) => b.rev - a.rev).slice(0, 5);
  const kpis = [["Today's sales", formatINR(todayRev), "bi-currency-rupee"], ["Total revenue", formatINR(revenue), "bi-graph-up-arrow"], ["Orders", orders.length, "bi-receipt"], ["In progress", pending, "bi-bicycle"], ["Customers", users.filter((u) => u.role === "customer").length, "bi-people"], ["Low / out of stock", low, "bi-exclamation-triangle"], ["Expiring ≤ 30 days", expiring, "bi-hourglass-split"]];
  return (
    <>
      <h1 className="adm-title">Dashboard</h1>
      <div className="kpi-grid">{kpis.map(([l, v, i]) => <div className="kpi" key={l}><i className={`bi ${i}`} /><small>{l}</small><b>{v}</b></div>)}</div>
      <div className="adm-cols">
        <section className="adm-card"><h2>Revenue, last 14 days</h2>
          <div className="bars" role="img" aria-label="Daily revenue for the last 14 days">{perDay.map((v, i) => <div key={days[i]} className="bar-col" title={`${days[i]}: ${formatINR(v)}`}><i style={{ height: `${(v / max) * 100}%` }} /><small>{days[i].slice(8)}</small></div>)}</div>
          {!ok.length && <p className="muted">No sales yet. Place an order from the store or use POS billing.</p>}</section>
        <section className="adm-card"><h2>Top products</h2>{top.length ? top.map((t) => <div className="kv" key={t.name}><span>{t.name} <small className="muted">× {t.qty}</small></span><b>{formatINR(t.rev)}</b></div>) : <p className="muted">Nothing sold yet.</p>}</section>
      </div>
      <section className="adm-card"><div className="adm-row"><h2>Recent orders</h2><Link to="/admin/orders">All orders</Link></div>
        {orders.slice(0, 6).map((o) => <div className="kv" key={o.id}><span>{o.id} · {o.customerName}<br /><small className="muted">{formatDate(o.createdAt)}</small></span><span><span className={`chip st-${effectiveStatus(o)}`}>{statusLabel(effectiveStatus(o))}</span> <b>{formatINR(o.totals.total)}</b></span></div>)}
        {!orders.length && <p className="muted">No orders yet.</p>}</section>
    </>
  );
}
