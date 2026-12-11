import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AddressForm from "../components/AddressForm";
import { useAuth } from "../context/AuthContext";
import { useOrders } from "../context/OrderContext";
import { useToast } from "../context/ToastContext";
import { formatDate } from "../utils/format";
import { POINTS_PER_RUPEE, TIERS, nextTier, tierFor } from "../utils/rewards";

export default function Account() {
  const { user, updateProfile, addAddress, updateAddress, removeAddress, setDefaultAddress, logout } = useAuth();
  const { ordersOf } = useOrders(); const toast = useToast(); const nav = useNavigate();
  const [tab, setTab] = useState("profile");
  const [p, setP] = useState({ name: user.name, phone: user.phone }); const [pErr, setPErr] = useState({});
  const [editing, setEditing] = useState(null); // null | "new" | address object

  const saveProfile = (e) => {
    e.preventDefault();
    const x = {};
    if (p.name.trim().length < 2) x.name = "Enter your name";
    if (!/^[6-9]\d{9}$/.test(p.phone)) x.phone = "Enter a 10-digit mobile number";
    setPErr(x);
    if (!Object.keys(x).length) { updateProfile({ name: p.name.trim(), phone: p.phone }); toast("Profile updated"); }
  };
  const tier = tierFor(user.lifetimePoints); const next = nextTier(user.lifetimePoints);
  const pct = next ? Math.min(100, Math.round(((user.lifetimePoints - tier.min) / (next.min - tier.min)) * 100)) : 100;
  const history = ordersOf(user.id).flatMap((o) => [
    { at: o.createdAt, text: `Earned on order ${o.id}`, pts: o.pointsEarned, cancelled: o.status === "cancelled" },
    ...(o.pointsRedeemed ? [{ at: o.createdAt, text: `Redeemed on order ${o.id}`, pts: -o.pointsRedeemed, cancelled: o.status === "cancelled" }] : []),
  ]);
  const tabs = [["profile", "Profile"], ["addresses", "Addresses"], ["rewards", "Rewards"]];

  return (
    <>
      <h1 className="page-title">Hi, {user.name.split(" ")[0]}</h1>
      <div className="seg wide-seg" role="tablist">{tabs.map(([k, l]) => <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? "on" : ""} onClick={() => setTab(k)}>{l}</button>)}</div>

      {tab === "profile" && (
        <form className="co-card" onSubmit={saveProfile} noValidate>
          <label className="fld">Email<input value={user.email} disabled /></label>
          <label className={`fld ${pErr.name ? "bad" : ""}`}>Full name<input value={p.name} onChange={(e) => setP({ ...p, name: e.target.value })} />{pErr.name && <small className="err-txt">{pErr.name}</small>}</label>
          <label className={`fld ${pErr.phone ? "bad" : ""}`}>Mobile<input value={p.phone} maxLength={10} inputMode="numeric" onChange={(e) => setP({ ...p, phone: e.target.value })} />{pErr.phone && <small className="err-txt">{pErr.phone}</small>}</label>
          <div className="row-gap"><button className="btn-brand" type="submit">Save changes</button><Link className="btn-ghost" to="/orders">My orders</Link><button type="button" className="btn-ghost" onClick={() => { logout(); nav("/"); toast("Logged out"); }}>Log out</button></div>
        </form>
      )}

      {tab === "addresses" && (
        <div className="co-card">
          {editing ? (
            <AddressForm initial={editing === "new" ? undefined : editing} saveLabel={editing === "new" ? "Add address" : "Update address"}
              onCancel={() => setEditing(null)}
              onSave={(a) => { editing === "new" ? addAddress(a) : updateAddress({ ...a, id: editing.id }); setEditing(null); toast("Address saved"); }} />
          ) : (
            <>
              {!user.addresses.length && <p className="muted">No saved addresses yet.</p>}
              {user.addresses.map((a) => (
                <div key={a.id} className="addr-row">
                  <div><b>{a.label}</b> {a.isDefault && <em className="chip">Default</em>}<br />{a.name} · {a.phone}<br /><small className="muted">{a.line1}, {a.area}, {a.city} {a.pin}</small></div>
                  <div className="cl-actions">{!a.isDefault && <button onClick={() => setDefaultAddress(a.id)}>Make default</button>}<button onClick={() => setEditing(a)}>Edit</button><button onClick={() => { removeAddress(a.id); toast("Address removed"); }}>Delete</button></div>
                </div>
              ))}
              <button className="btn-brand" onClick={() => setEditing("new")}><i className="bi bi-plus-lg" /> Add address</button>
            </>
          )}
        </div>
      )}

      {tab === "rewards" && (
        <>
          <div className="reward-hero">
            <small>Elite Rewards · {tier.name} member</small>
            <b>{user.points} points</b>
            <span>Worth ₹{Math.floor(user.points / POINTS_PER_RUPEE)} at checkout</span>
            <div className="bar"><i style={{ width: `${pct}%` }} /></div>
            <small>{next ? `${next.min - user.lifetimePoints} more points to reach ${next.name}` : "You're at the top tier!"}</small>
          </div>
          <div className="tier-grid">{TIERS.map((t) => <div key={t.name} className={`tier ${t.name === tier.name ? "on" : ""}`}><b>{t.name}</b><small>{t.min}+ lifetime points</small><span>{t.perk}</span></div>)}</div>
          <div className="co-card">
            <h2>How it works</h2>
            <p className="muted">Earn 1 point for every ₹10 you pay. Redeem 10 points for ₹1 off (up to 20% of an order). Tier perks apply automatically. New accounts get 50 welcome points.</p>
            <h3>Points activity</h3>
            {history.length ? history.map((h, i) => <div key={i} className="kv"><span>{h.text}{h.cancelled && " (order cancelled)"}<br /><small className="muted">{formatDate(h.at)}</small></span><b className={h.pts >= 0 ? "ok-txt" : "err-txt"}>{h.pts > 0 ? "+" : ""}{h.pts}</b></div>) : <p className="muted">No activity yet. Place an order to start earning.</p>}
          </div>
        </>
      )}
    </>
  );
}
