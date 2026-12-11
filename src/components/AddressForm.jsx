import { useState } from "react";
import { isServiceable } from "../utils/delivery";

const EMPTY = { label: "Home", name: "", phone: "", line1: "", area: "", city: "Hyderabad", pin: "", isDefault: false };

// Used in checkout and in the account page. Calls onSave(address) only when every field is valid.
export default function AddressForm({ initial, onSave, onCancel, saveLabel = "Save address" }) {
  const [f, setF] = useState({ ...EMPTY, ...initial });
  const [err, setErr] = useState({});
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const x = {};
    if (!f.name.trim()) x.name = "Enter the receiver's name";
    if (!/^[6-9]\d{9}$/.test(f.phone)) x.phone = "Enter a 10-digit mobile number";
    if (!f.line1.trim()) x.line1 = "Enter house / flat and street";
    if (!f.area.trim()) x.area = "Enter the area";
    if (!f.city.trim()) x.city = "Enter the city";
    if (!/^\d{6}$/.test(f.pin)) x.pin = "Enter a 6-digit PIN code";
    setErr(x);
    if (!Object.keys(x).length) onSave({ ...f, name: f.name.trim(), line1: f.line1.trim(), area: f.area.trim(), city: f.city.trim() });
  };
  const field = (k, label, props = {}) => (
    <label className={`fld ${err[k] ? "bad" : ""}`}>{label}
      <input value={f[k]} onChange={set(k)} aria-invalid={Boolean(err[k])} {...props} />
      {err[k] && <small className="err-txt">{err[k]}</small>}
    </label>
  );
  return (
    <form className="addr-form" onSubmit={submit} noValidate>
      <div className="grid2">
        <label className="fld">Save as
          <select value={f.label} onChange={set("label")}><option>Home</option><option>Work</option><option>Other</option></select>
        </label>
        {field("name", "Receiver name")}
        {field("phone", "Mobile number", { inputMode: "numeric", maxLength: 10 })}
        {field("pin", "PIN code", { inputMode: "numeric", maxLength: 6 })}
      </div>
      {field("line1", "Flat / house no. and street")}
      <div className="grid2">{field("area", "Area / locality")}{field("city", "City")}</div>
      {/^\d{6}$/.test(f.pin) && !isServiceable(f.city.trim(), f.pin) && <p className="warn-txt">Heads up: this demo only delivers to Hyderabad PIN codes starting with 500.</p>}
      <label className="chk"><input type="checkbox" checked={f.isDefault} onChange={set("isDefault")} /> Make this my default address</label>
      <div className="row-gap">
        <button className="btn-brand" type="submit">{saveLabel}</button>
        {onCancel && <button className="btn-ghost" type="button" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}
