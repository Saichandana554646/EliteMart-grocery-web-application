import { useState } from "react";
import { useStore } from "../../context/StoreContext";
import { useToast } from "../../context/ToastContext";
import { describeCoupon } from "../../utils/coupons";

const blank = { code: "", type: "percent", value: "", cap: "", min: "", active: true, desc: "", editing: false };
export default function Coupons() {
  const { coupons, setCoupons } = useStore(); const toast = useToast(); const [f, setF] = useState(null); const [err, setErr] = useState("");
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));
  const save = (e) => {
    e.preventDefault();
    const code = f.code.trim().toUpperCase(), value = Number(f.value), min = Number(f.min || 0), cap = Number(f.cap || 0);
    if (!/^[A-Z0-9]{3,15}$/.test(code)) return setErr("Code: 3-15 letters or numbers");
    if (!f.editing && coupons.some((c) => c.code === code)) return setErr("This code already exists");
    if (!(value > 0) || (f.type === "percent" && value > 100)) return setErr("Enter a valid value (percent must be 1-100)");
    if (min < 0 || cap < 0) return setErr("Minimum order and cap cannot be negative");
    const item = { code, type: f.type, value, cap, min, active: f.active, desc: f.desc.trim() };
    setCoupons((l) => (f.editing ? l.map((c) => (c.code === code ? item : c)) : [...l, item])); setF(null); setErr(""); toast("Coupon saved");
  };
  return (
    <>
      <div className="adm-row"><h1 className="adm-title">Coupons</h1>{!f && <button className="btn-brand" onClick={() => setF(blank)}><i className="bi bi-plus-lg" /> New coupon</button>}</div>
      {f && <form className="adm-card" onSubmit={save} noValidate><div className="grid2">
        <label className="fld">Code<input value={f.code} disabled={f.editing} onChange={set("code")} /></label>
        <label className="fld">Type<select value={f.type} onChange={set("type")}><option value="percent">Percent off</option><option value="flat">Flat ₹ off</option></select></label>
        <label className="fld">{f.type === "percent" ? "Percent" : "Amount (₹)"}<input type="number" value={f.value} onChange={set("value")} /></label>
        <label className="fld">Max discount ₹ (0 = none)<input type="number" value={f.cap} onChange={set("cap")} disabled={f.type === "flat"} /></label>
        <label className="fld">Minimum order ₹<input type="number" value={f.min} onChange={set("min")} /></label>
        <label className="fld">Description (optional)<input value={f.desc} onChange={set("desc")} /></label></div>
        <label className="chk"><input type="checkbox" checked={f.active} onChange={set("active")} /> Active</label>{err && <p className="err-txt">{err}</p>}
        <div className="row-gap"><button className="btn-brand">Save coupon</button><button type="button" className="btn-ghost" onClick={() => { setF(null); setErr(""); }}>Cancel</button></div></form>}
      <div className="tbl-wrap"><table className="adm-table"><thead><tr><th>Code</th><th>Offer</th><th>Status</th><th /></tr></thead>
        <tbody>{coupons.map((c) => <tr key={c.code}><td><b>{c.code}</b></td><td>{describeCoupon(c)}</td><td><span className={`chip ${c.active ? "" : "st-cancelled"}`}>{c.active ? "Active" : "Off"}</span></td>
          <td className="tbl-act"><button onClick={() => setCoupons((l) => l.map((x) => (x.code === c.code ? { ...x, active: !x.active } : x)))}>{c.active ? "Turn off" : "Turn on"}</button><button onClick={() => setF({ ...c, value: c.value, cap: c.cap, min: c.min, editing: true })}>Edit</button><button onClick={() => { setCoupons((l) => l.filter((x) => x.code !== c.code)); toast("Coupon deleted"); }}>Delete</button></td></tr>)}</tbody></table></div>
    </>
  );
}
