import { Link, useParams } from "react-router-dom";
import ProductImage from "../components/common/ProductImage";
import { useAuth } from "../context/AuthContext";
import { useOrders } from "../context/OrderContext";
import { ETA_MINUTES } from "../utils/delivery";
import { formatDate, formatINR } from "../utils/format";
import { METHOD_LABEL } from "../utils/payment";

export default function OrderConfirmed() {
  const { id } = useParams(); const { user, isAdmin } = useAuth(); const { getOrder } = useOrders();
  const o = getOrder(id);
  if (!o || (o.userId !== user.id && !isAdmin)) return <div className="empty-state"><h1>Order not found</h1><Link className="btn-brand" to="/orders">My orders</Link></div>;
  const eta = new Date(new Date(o.createdAt).getTime() + ETA_MINUTES * 60000).toLocaleTimeString("en-IN", { timeStyle: "short" });
  return (
    <div className="confirm">
      <div className="confirm-hero"><i className="bi bi-check-circle-fill" /><h1>Order confirmed!</h1><p>Thank you, {o.customerName}. Estimated delivery by <b>{eta}</b> (simulated).</p></div>
      <div className="co-card">
        <div className="kv"><span>Order ID</span><b>{o.id}</b></div>
        <div className="kv"><span>Placed</span><b>{formatDate(o.createdAt)}</b></div>
        <div className="kv"><span>Payment</span><b>{METHOD_LABEL[o.payment.method]} · {o.payment.status}{o.payment.last4 ? ` (•••• ${o.payment.last4})` : ""}</b></div>
        <div className="kv"><span>Deliver to</span><b>{o.address.line1}, {o.address.area}, {o.address.city} {o.address.pin}</b></div>
        <div className="mini-items">{o.items.map((i) => <div key={i.id} className="mini-item"><div className="mi-img"><ProductImage src={i.image} alt={i.name} label={i.name} /></div><span>{i.name} <small className="muted">× {i.qty}</small></span><b>{formatINR(i.price * i.qty)}</b></div>)}</div>
        <div className="kv grand"><span>Total paid / payable</span><b>{formatINR(o.totals.total)}</b></div>
        {o.pointsEarned > 0 && <p className="ok-txt">+{o.pointsEarned} reward points earned</p>}
        <div className="row-gap"><Link className="btn-brand" to={`/orders/${o.id}`}>Track order</Link><Link className="btn-ghost" to="/">Continue shopping</Link></div>
      </div>
    </div>
  );
}
