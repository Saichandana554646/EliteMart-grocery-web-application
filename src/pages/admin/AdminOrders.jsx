import { useState } from "react";
import Invoice from "../../components/Invoice";
import Modal from "../../components/Modal";
import { useOrders } from "../../context/OrderContext";
import { useToast } from "../../context/ToastContext";
import { formatDate, formatINR } from "../../utils/format";
import { METHOD_LABEL } from "../../utils/payment";
import { STAGES, effectiveStatus, statusLabel } from "../../utils/orders";

export default function AdminOrders() {
  const { orders, setOrders, cancelOrder } = useOrders(); const toast = useToast();
  const [status, setStatus] = useState("all"); const [q, setQ] = useState(""); const [open, setOpen] = useState(null); const [inv, setInv] = useState(null); const [ask, setAsk] = useState(null);
  const rows = orders.filter((o) => (status === "all" || effectiveStatus(o) === status) && (!q || `${o.id} ${o.customerName} ${o.phone}`.toLowerCase().includes(q.toLowerCase())));
  const setSt = (id, s) => { setOrders((l) => l.map((o) => (o.id === id ? { ...o, adminStatus: s } : o))); toast(`Order marked ${statusLabel(s)}`); };
  return (
    <>
      <h1 className="adm-title">Orders <small className="muted">({orders.length})</small></h1>
      <div className="adm-tools"><input placeholder="Search order ID, name or phone" value={q} onChange={(e) => setQ(e.target.value)} /><select value={status} onChange={(e) => setStatus(e.target.value)}><option value="all">All statuses</option>{STAGES.map((s) => <option key={s.key} value={s.key}>{s.label}</option>)}<option value="cancelled">Cancelled</option></select></div>
      {!rows.length && <p className="muted pad">No orders found.</p>}
      <div className="ord-list">{rows.map((o) => { const s = effectiveStatus(o); return (
        <div className="adm-card" key={o.id}>
          <div className="adm-row"><div><b>{o.id}</b> {o.source === "pos" && <em className="chip">POS</em>}<br /><small className="muted">{formatDate(o.createdAt)} · {o.customerName} · {o.phone}</small></div><div><span className={`chip st-${s}`}>{statusLabel(s)}</span> <b>{formatINR(o.totals.total)}</b> <button className="link-btn" onClick={() => setOpen(open === o.id ? null : o.id)}>{open === o.id ? "Hide" : "Details"}</button></div></div>
          {open === o.id && <div className="ord-detail">
            {o.items.map((i) => <div className="kv" key={i.id}><span>{i.name} <small className="muted">× {i.qty}</small></span><b>{formatINR(i.price * i.qty)}</b></div>)}
            <div className="kv"><span>Payment</span><b>{METHOD_LABEL[o.payment.method] || o.payment.method} · {o.payment.status}</b></div>
            <div className="kv"><span>Address</span><b>{o.address.line1}{o.address.area && `, ${o.address.area}`}, {o.address.city} {o.address.pin}</b></div>
            <div className="row-gap">
              {s !== "cancelled" && <label>Status <select value={s} onChange={(e) => setSt(o.id, e.target.value)}>{STAGES.map((x) => <option key={x.key} value={x.key}>{x.label}</option>)}</select></label>}
              <button className="btn-navy" onClick={() => setInv(o)}><i className="bi bi-file-earmark-text" /> GST invoice</button>
              {s !== "cancelled" && (ask === o.id ? <><span className="err-txt">Cancel and restock?</span><button className="btn-ghost" onClick={() => { cancelOrder(o.id, true); setAsk(null); toast("Order cancelled and restocked"); }}>Yes</button><button className="btn-ghost" onClick={() => setAsk(null)}>No</button></> : <button className="btn-ghost" onClick={() => setAsk(o.id)}>Cancel order</button>)}
            </div></div>}
        </div>); })}</div>
      {inv && <Modal title={`Invoice ${inv.id}`} onClose={() => setInv(null)} wide><Invoice order={inv} /></Modal>}
    </>
  );
}
