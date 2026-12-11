import { useState } from "react";
import Invoice from "../../components/Invoice";
import Modal from "../../components/Modal";
import ProductImage from "../../components/common/ProductImage";
import { useOrders } from "../../context/OrderContext";
import { useProducts } from "../../context/ProductContext";
import { useStore } from "../../context/StoreContext";
import { useToast } from "../../context/ToastContext";
import { formatINR } from "../../utils/format";
import { gstRate, splitGst } from "../../utils/gst";
import { productImage } from "../../utils/images";
import { matchProduct } from "../../utils/search";

export default function POS() {
  const { products, getById } = useProducts(); const { getCategory } = useStore(); const { createPosSale } = useOrders(); const toast = useToast();
  const [q, setQ] = useState(""); const [cart, setCart] = useState([]); const [cust, setCust] = useState({ name: "", phone: "" }); const [method, setMethod] = useState("cash"); const [disc, setDisc] = useState(""); const [bill, setBill] = useState(null);
  const hits = (q ? products.filter((p) => matchProduct(p, q, getCategory)) : products).slice(0, 12);
  const lines = cart.map((c) => ({ product: getById(c.id), qty: c.qty })).filter((l) => l.product);
  const add = (p) => { if (p.stock <= 0) return toast(`${p.name} is out of stock`, "err"); setCart((c) => { const f = c.find((x) => x.id === p.id); if (f && f.qty >= p.stock) { toast(`Only ${p.stock} in stock`, "err"); return c; } return f ? c.map((x) => (x.id === p.id ? { ...x, qty: x.qty + 1 } : x)) : [...c, { id: p.id, qty: 1 }]; }); };
  const setQty = (id, qty) => setCart((c) => (qty <= 0 ? c.filter((x) => x.id !== id) : c.map((x) => (x.id === id ? { ...x, qty: Math.min(qty, getById(id)?.stock || 1) } : x))));
  const sub = lines.reduce((s, l) => s + l.product.price * l.qty, 0); const discount = Math.min(sub, Math.max(0, Number(disc) || 0)); const total = sub - discount;
  const gstIncluded = lines.reduce((s, l) => s + splitGst(l.product.price * l.qty, gstRate(l.product)).tax, 0) * (sub ? total / sub : 0);
  const finish = () => {
    if (!lines.length) return toast("Add at least one item", "err");
    if (cust.phone && !/^[6-9]\d{9}$/.test(cust.phone)) return toast("Customer phone must be 10 digits", "err");
    const r = createPosSale({ lines, customer: cust, method, discount }); if (!r.ok) return toast(r.msg, "err");
    setBill(r.order); setCart([]); setDisc(""); setCust({ name: "", phone: "" }); toast("Bill generated");
  };
  return (
    <>
      <h1 className="adm-title">POS billing</h1>
      <div className="pos">
        <section>
          <input className="pos-search" autoFocus placeholder="Search product name, brand or ID…" value={q} onChange={(e) => setQ(e.target.value)} />
          <div className="pos-grid">{hits.map((p) => <button key={p.id} className="pos-item" onClick={() => add(p)} disabled={p.stock <= 0}><div className="mi-img big"><ProductImage src={productImage(p)} alt={p.name} label={p.name} /></div><b>{p.name}</b><small>{p.unit}</small><span>{formatINR(p.price)} · <em className={p.stock <= 10 ? "err-txt" : ""}>{p.stock} left</em></span></button>)}</div>
          {!hits.length && <p className="muted">No products match.</p>}
        </section>
        <aside className="adm-card pos-bill">
          <h2>Current bill</h2>
          {!lines.length && <p className="muted">Click products to add them.</p>}
          {lines.map((l) => <div className="mini-item pos-line" key={l.product.id}><span>{l.product.name}<br /><small className="muted">{formatINR(l.product.price)} · GST {gstRate(l.product)}%</small></span><div className="stepper sm"><button aria-label="Decrease" onClick={() => setQty(l.product.id, l.qty - 1)}>−</button><span>{l.qty}</span><button aria-label="Increase" onClick={() => setQty(l.product.id, l.qty + 1)}>+</button></div><b>{formatINR(l.product.price * l.qty)}</b></div>)}
          <div className="grid2"><label className="fld">Customer name<input value={cust.name} onChange={(e) => setCust({ ...cust, name: e.target.value })} placeholder="Walk-in" /></label><label className="fld">Phone<input value={cust.phone} maxLength={10} onChange={(e) => setCust({ ...cust, phone: e.target.value })} /></label>
            <label className="fld">Discount (₹)<input type="number" min="0" value={disc} onChange={(e) => setDisc(e.target.value)} /></label><label className="fld">Payment<select value={method} onChange={(e) => setMethod(e.target.value)}><option value="cash">Cash</option><option value="upi">UPI</option><option value="card">Card</option></select></label></div>
          <div className="kv"><span>Subtotal</span><b>{formatINR(sub)}</b></div>{discount > 0 && <div className="kv"><span>Discount</span><b>−{formatINR(discount)}</b></div>}<div className="kv"><span>GST included</span><b>{formatINR(Math.round(gstIncluded * 100) / 100)}</b></div><div className="kv grand"><span>Total</span><b>{formatINR(total)}</b></div>
          <button className="btn-brand wide" onClick={finish}>Generate bill & invoice</button>
        </aside>
      </div>
      {bill && <Modal title={`Invoice ${bill.id}`} onClose={() => setBill(null)} wide><Invoice order={bill} /></Modal>}
    </>
  );
}
