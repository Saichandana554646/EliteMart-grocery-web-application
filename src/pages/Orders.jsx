import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ProductImage from "../components/common/ProductImage";
import { useAuth } from "../context/AuthContext";
import { useOrders } from "../context/OrderContext";
import { formatDate, formatINR } from "../utils/format";
import { effectiveStatus, statusLabel } from "../utils/orders";

export default function Orders() {
  const { user } = useAuth(); const { ordersOf } = useOrders();
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 10000); return () => clearInterval(t); }, []);
  const list = ordersOf(user.id);
  if (!list.length) return <div className="empty-state"><i className="bi bi-receipt big-ico" /><h1>No orders yet</h1><p>Your orders will show up here after your first checkout.</p><Link className="btn-brand" to="/categories">Start shopping</Link></div>;
  return (
    <>
      <h1 className="page-title">My orders <small className="muted">({list.length})</small></h1>
      <div className="ord-list">
        {list.map((o) => {
          const s = effectiveStatus(o, now);
          return (
            <Link key={o.id} to={`/orders/${o.id}`} className="ord-card">
              <div className="ord-head"><b>{o.id}</b><span className={`chip st-${s}`}>{statusLabel(s)}</span></div>
              <div className="ord-thumbs">{o.items.slice(0, 5).map((i) => <div key={i.id} className="mi-img"><ProductImage src={i.image} alt={i.name} label={i.name} /></div>)}{o.items.length > 5 && <span className="muted">+{o.items.length - 5}</span>}</div>
              <div className="ord-foot"><span className="muted">{formatDate(o.createdAt)} · {o.items.reduce((n, i) => n + i.qty, 0)} items</span><b>{formatINR(o.totals.total)}</b></div>
            </Link>
          );
        })}
      </div>
    </>
  );
}
