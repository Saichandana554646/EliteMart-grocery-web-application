import { formatDate } from "../utils/format";
import { METHOD_LABEL } from "../utils/payment";
import { SELLER, splitGst } from "../utils/gst";

const inr = (n) => "₹" + n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

// GST tax invoice for one order. Prices are GST-inclusive, so the tax is split out of each line (CGST + SGST).
export default function Invoice({ order }) {
  const lines = order.items.map((i) => { const gross = i.price * i.qty; const g = splitGst(gross, i.gst ?? 5); return { ...i, gross, rate: i.gst ?? 5, ...g }; });
  const discount = (order.totals.couponDiscount || 0) + (order.totals.pointsDiscount || 0);
  const fees = (order.totals.delivery || 0) + (order.totals.handling || 0);
  const byRate = {};
  lines.forEach((l) => { const r = (byRate[l.rate] ||= { taxable: 0, cgst: 0, sgst: 0 }); r.taxable += l.taxable; r.cgst += l.cgst; r.sgst += l.sgst; });
  const tax = lines.reduce((s, l) => s + l.tax, 0);
  return (
    <div className="invoice-wrap">
      <div className="invoice-sheet">
        <header className="inv-head"><div><h2>TAX INVOICE</h2><b>{SELLER.name}</b><br />{SELLER.addr}<br />GSTIN: {SELLER.gstin}</div>
          <div className="inv-meta"><div>Invoice no: <b>{order.id}</b></div><div>Date: {formatDate(order.createdAt)}</div><div>Payment: {METHOD_LABEL[order.payment.method] || order.payment.method} ({order.payment.status})</div></div></header>
        <div className="inv-bill"><b>Billed to:</b> {order.customerName}{order.phone && ` · ${order.phone}`}<br />{order.address.line1}{order.address.area && `, ${order.address.area}`}{order.address.city && `, ${order.address.city}`} {order.address.pin}</div>
        <table className="inv-table"><thead><tr><th>#</th><th>Item</th><th>Qty</th><th>Rate (incl. GST)</th><th>Taxable</th><th>GST %</th><th>CGST</th><th>SGST</th><th>Amount</th></tr></thead>
          <tbody>{lines.map((l, i) => <tr key={i}><td>{i + 1}</td><td>{l.name} <small>{l.unit}</small></td><td>{l.qty}</td><td>{inr(l.price)}</td><td>{inr(l.taxable)}</td><td>{l.rate}%</td><td>{inr(l.cgst)}</td><td>{inr(l.sgst)}</td><td>{inr(l.gross)}</td></tr>)}</tbody></table>
        <table className="inv-table small"><thead><tr><th>GST slab</th><th>Taxable value</th><th>CGST</th><th>SGST</th></tr></thead>
          <tbody>{Object.entries(byRate).map(([r, v]) => <tr key={r}><td>{r}%</td><td>{inr(v.taxable)}</td><td>{inr(v.cgst)}</td><td>{inr(v.sgst)}</td></tr>)}</tbody></table>
        <div className="inv-total">
          <div><span>Items total</span><b>{inr(order.totals.subtotal)}</b></div>
          {discount > 0 && <div><span>Discounts</span><b>−{inr(discount)}</b></div>}
          {fees > 0 && <div><span>Delivery + handling</span><b>{inr(fees)}</b></div>}
          <div><span>Total GST included</span><b>{inr(tax)}</b></div>
          <div className="grand"><span>Grand total</span><b>{inr(order.totals.total)}</b></div>
        </div>
        <footer>This is a computer-generated demo invoice. Sample GSTIN, not for tax filing.</footer>
      </div>
      <button className="btn-brand no-print" onClick={() => window.print()}><i className="bi bi-printer" /> Print / Save as PDF</button>
    </div>
  );
}
