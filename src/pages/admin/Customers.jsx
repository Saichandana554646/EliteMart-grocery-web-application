import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useOrders } from "../../context/OrderContext";
import { useToast } from "../../context/ToastContext";
import { formatDate, formatINR } from "../../utils/format";
import { tierFor } from "../../utils/rewards";
import { live } from "./helpers";

export default function Customers() {
  const { users, setUsers } = useAuth(); const { orders } = useOrders(); const toast = useToast(); const [q, setQ] = useState("");
  const list = users.filter((u) => u.role === "customer" && (!q || `${u.name} ${u.email} ${u.phone}`.toLowerCase().includes(q.toLowerCase())));
  const toggle = (u) => { setUsers((l) => l.map((x) => (x.id === u.id ? { ...x, blocked: !x.blocked } : x))); toast(u.blocked ? `${u.name} unblocked` : `${u.name} blocked`); };
  return (
    <>
      <h1 className="adm-title">Customers <small className="muted">({list.length})</small></h1>
      <div className="adm-tools"><input placeholder="Search name, email or phone" value={q} onChange={(e) => setQ(e.target.value)} /></div>
      <div className="tbl-wrap"><table className="adm-table"><thead><tr><th>Customer</th><th>Contact</th><th>Orders</th><th>Spent</th><th>Tier / points</th><th>Joined</th><th /></tr></thead>
        <tbody>{list.map((u) => { const mine = orders.filter((o) => o.userId === u.id); const spent = live(mine).reduce((s, o) => s + o.totals.total, 0); return (
          <tr key={u.id}><td><b>{u.name}</b> {u.blocked && <span className="chip st-cancelled">Blocked</span>}</td><td>{u.email}<br /><small className="muted">{u.phone}</small></td><td>{mine.length}</td><td>{formatINR(spent)}</td><td>{tierFor(u.lifetimePoints).name} · {u.points} pts</td><td>{formatDate(u.createdAt).split(",")[0]}</td><td className="tbl-act"><button onClick={() => toggle(u)}>{u.blocked ? "Unblock" : "Block"}</button></td></tr>); })}</tbody></table>
        {!list.length && <p className="muted pad">No customers yet.</p>}</div>
    </>
  );
}
