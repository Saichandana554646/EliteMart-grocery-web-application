import { useState } from "react";
import { useOrders } from "../../context/OrderContext";
import { useStore } from "../../context/StoreContext";
import { downloadCsv } from "../../utils/csv";
import { formatINR } from "../../utils/format";
import { splitGst } from "../../utils/gst";
import { METHOD_LABEL } from "../../utils/payment";
import { effectiveStatus, statusLabel } from "../../utils/orders";
import { dayKey, live } from "./helpers";

const addDays = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return d.toLocaleDateString("en-CA"); };
export default function Reports() {
  const { orders } = useOrders(); const { getCategory } = useStore();
  const [from, setFrom] = useState(addDays(-29)); const [to, setTo] = useState(addDays(0));
  const inRange = orders.filter((o) => { const d = dayKey(o.createdAt); return d >= from && d <= to; });
  const ok = live(inRange);
  const revenue = ok.reduce((s, o) => s + o.totals.total, 0);
  const gst = ok.reduce((s, o) => s + o.items.reduce((a, i) => a + splitGst(i.price * i.qty, i.gst ?? 5).tax, 0), 0);
  const byDay = {}, byCat = {}, byProd = {}, byPay = {};
  ok.forEach((o) => {
    const d = (byDay[dayKey(o.createdAt)] ||= { orders: 0, rev: 0 }); d.orders++; d.rev += o.totals.total;
    const p = (byPay[o.payment.method] ||= { orders: 0, rev: 0 }); p.orders++; p.rev += o.totals.total;
    o.items.forEach((i) => { const c = (byCat[i.category || "other"] ||= { qty: 0, rev: 0 }); c.qty += i.qty; c.rev += i.qty * i.price; const r = (byProd[i.id] ||= { name: i.name, qty: 0, rev: 0 }); r.qty += i.qty; r.rev += i.qty * i.price; });
  });
  const days = Object.entries(byDay).sort(([a], [b]) => b.localeCompare(a));
  const exportCsv = () => downloadCsv(`sales-${from}-to-${to}.csv`, [["Order ID", "Date", "Customer", "Source", "Items", "Total", "Payment", "Status"], ...inRange.map((o) => [o.id, o.createdAt, o.customerName, o.source || "online", o.items.reduce((n, i) => n + i.qty, 0), o.totals.total, METHOD_LABEL[o.payment.method] || o.payment.method, statusLabel(effectiveStatus(o))])]);
  return (
    <>
      <div className="adm-row"><h1 className="adm-title">Sales reports</h1><button className="btn-navy" onClick={exportCsv} disabled={!inRange.length}><i className="bi bi-download" /> Export CSV</button></div>
      <div className="adm-tools"><label>From <input type="date" value={from} max={to} onChange={(e) => setFrom(e.target.value)} /></label><label>To <input type="date" value={to} min={from} onChange={(e) => setTo(e.target.value)} /></label></div>
      <div className="kpi-grid"><div className="kpi"><small>Orders (excl. cancelled)</small><b>{ok.length}</b></div><div className="kpi"><small>Sales</small><b>{formatINR(revenue)}</b></div><div className="kpi"><small>Average order</small><b>{formatINR(ok.length ? Math.round(revenue / ok.length) : 0)}</b></div><div className="kpi"><small>GST included in sales</small><b>{formatINR(Math.round(gst))}</b></div><div className="kpi"><small>Cancelled</small><b>{inRange.length - ok.length}</b></div></div>
      {!ok.length ? <p className="adm-card muted">No sales in this date range.</p> : (
        <div className="adm-cols">
          <section className="adm-card"><h2>By day</h2>{days.map(([d, v]) => <div className="kv" key={d}><span>{d} <small className="muted">{v.orders} orders</small></span><b>{formatINR(v.rev)}</b></div>)}</section>
          <section className="adm-card"><h2>By category</h2>{Object.entries(byCat).sort(([, a], [, b]) => b.rev - a.rev).map(([k, v]) => <div className="kv" key={k}><span>{getCategory(k)?.name || k} <small className="muted">{v.qty} units</small></span><b>{formatINR(v.rev)}</b></div>)}
            <h2>By payment</h2>{Object.entries(byPay).map(([k, v]) => <div className="kv" key={k}><span>{METHOD_LABEL[k] || k} <small className="muted">{v.orders} orders</small></span><b>{formatINR(v.rev)}</b></div>)}</section>
          <section className="adm-card"><h2>Top 10 products</h2>{Object.values(byProd).sort((a, b) => b.rev - a.rev).slice(0, 10).map((p) => <div className="kv" key={p.name}><span>{p.name} <small className="muted">× {p.qty}</small></span><b>{formatINR(p.rev)}</b></div>)}</section>
        </div>)}
    </>
  );
}
