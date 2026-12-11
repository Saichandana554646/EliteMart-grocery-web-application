import { useState } from "react";
import { useProducts } from "../../context/ProductContext";
import { useStore } from "../../context/StoreContext";
import { useToast } from "../../context/ToastContext";
import { formatINR } from "../../utils/format";
import { LOW_STOCK, daysUntil } from "./helpers";

export default function Inventory() {
  const { products, setProducts } = useProducts(); const { suppliers } = useStore(); const toast = useToast();
  const [view, setView] = useState("all");
  const patch = (id, change) => setProducts((l) => l.map((p) => (p.id === id ? { ...p, ...change } : p)));
  const exp = (p) => daysUntil(p.expiry);
  const filters = {
    all: () => true, low: (p) => p.stock > 0 && p.stock <= LOW_STOCK, out: (p) => p.stock === 0,
    soon: (p) => exp(p) !== null && exp(p) >= 0 && exp(p) <= 30, expired: (p) => exp(p) !== null && exp(p) < 0,
  };
  const n = (k) => products.filter(filters[k]).length;
  const value = products.reduce((s, p) => s + p.price * p.stock, 0);
  const tabs = [["all", "All"], ["low", "Low stock"], ["out", "Out of stock"], ["soon", "Expiring ≤ 30 days"], ["expired", "Expired"]];
  const setStock = (p, v) => { const x = Math.max(0, Math.floor(Number(v) || 0)); patch(p.id, { stock: x }); };
  return (
    <>
      <h1 className="adm-title">Inventory & expiry</h1>
      <div className="kpi-grid"><div className="kpi"><small>Stock value (at selling price)</small><b>{formatINR(value)}</b></div><div className="kpi"><small>Low stock (≤ {LOW_STOCK})</small><b>{n("low")}</b></div><div className="kpi"><small>Out of stock</small><b>{n("out")}</b></div><div className="kpi"><small>Expiring soon / expired</small><b>{n("soon")} / {n("expired")}</b></div></div>
      <div className="seg wide-seg" role="tablist">{tabs.map(([k, l]) => <button key={k} className={view === k ? "on" : ""} onClick={() => setView(k)}>{l} ({n(k)})</button>)}</div>
      <div className="tbl-wrap"><table className="adm-table"><thead><tr><th>Product</th><th>Stock</th><th>Expiry date</th><th>Status</th><th>Supplier</th></tr></thead>
        <tbody>{products.filter(filters[view]).map((p) => { const d = exp(p); return (
          <tr key={p.id}><td><b>{p.name}</b><br /><small className="muted">#{p.id} · {p.unit}</small></td>
            <td><div className="stepper sm"><button aria-label="Decrease stock" onClick={() => setStock(p, p.stock - 1)}>−</button><input aria-label={`Stock of ${p.name}`} value={p.stock} onChange={(e) => setStock(p, e.target.value)} /><button aria-label="Increase stock" onClick={() => setStock(p, p.stock + 1)}>+</button><button title="Add 10" onClick={() => { setStock(p, p.stock + 10); toast(`+10 added to ${p.name}`); }}>+10</button></div></td>
            <td><input type="date" value={p.expiry || ""} onChange={(e) => patch(p.id, { expiry: e.target.value || undefined })} /></td>
            <td>{p.stock === 0 ? <span className="chip st-cancelled">Out of stock</span> : p.stock <= LOW_STOCK ? <span className="chip st-placed">Low</span> : <span className="chip">OK</span>} {d !== null && (d < 0 ? <span className="chip st-cancelled">Expired {-d}d ago</span> : d <= 30 ? <span className="chip st-placed">Expires in {d}d</span> : null)}</td>
            <td><select value={p.supplierId || ""} onChange={(e) => patch(p.id, { supplierId: e.target.value || undefined })}><option value="">None</option>{suppliers.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select></td></tr>); })}</tbody></table></div>
    </>
  );
}
