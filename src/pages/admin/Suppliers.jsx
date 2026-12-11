import { useState } from "react";
import { useProducts } from "../../context/ProductContext";
import { useStore } from "../../context/StoreContext";
import { useToast } from "../../context/ToastContext";

export default function Suppliers() {
  const { suppliers, setSuppliers } = useStore(); const { products } = useProducts(); const toast = useToast();
  const [f, setF] = useState(null); const [err, setErr] = useState({});
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));
  const save = (e) => {
    e.preventDefault(); const x = {};
    if (f.name.trim().length < 2) x.name = "Enter the supplier name";
    if (!/^[6-9]\d{9}$/.test(f.phone)) x.phone = "Enter a 10-digit mobile number";
    if (f.email && !/^\S+@\S+\.\S+$/.test(f.email)) x.email = "Enter a valid email";
    setErr(x); if (Object.keys(x).length) return;
    setSuppliers((l) => (f.id ? l.map((s) => (s.id === f.id ? f : s)) : [...l, { ...f, id: "s" + Date.now().toString(36) }])); setF(null); toast("Supplier saved");
  };
  const e1 = (k) => err[k] && <small className="err-txt">{err[k]}</small>;
  return (
    <>
      <div className="adm-row"><h1 className="adm-title">Suppliers</h1>{!f && <button className="btn-brand" onClick={() => { setF({ name: "", contact: "", phone: "", email: "", items: "" }); setErr({}); }}><i className="bi bi-plus-lg" /> Add supplier</button>}</div>
      {f && <form className="adm-card" onSubmit={save} noValidate><div className="grid2">
        <label className={`fld ${err.name ? "bad" : ""}`}>Company<input value={f.name} onChange={set("name")} />{e1("name")}</label><label className="fld">Contact person<input value={f.contact} onChange={set("contact")} /></label>
        <label className={`fld ${err.phone ? "bad" : ""}`}>Phone<input value={f.phone} maxLength={10} onChange={set("phone")} />{e1("phone")}</label><label className={`fld ${err.email ? "bad" : ""}`}>Email<input value={f.email} onChange={set("email")} />{e1("email")}</label></div>
        <label className="fld">Supplies<input value={f.items} onChange={set("items")} /></label><div className="row-gap"><button className="btn-brand">Save</button><button type="button" className="btn-ghost" onClick={() => setF(null)}>Cancel</button></div></form>}
      <div className="tbl-wrap"><table className="adm-table"><thead><tr><th>Supplier</th><th>Contact</th><th>Supplies</th><th>Products linked</th><th /></tr></thead>
        <tbody>{suppliers.map((s) => <tr key={s.id}><td><b>{s.name}</b></td><td>{s.contact}<br /><small className="muted">{s.phone} · {s.email}</small></td><td>{s.items}</td><td>{products.filter((p) => p.supplierId === s.id).length}</td><td className="tbl-act"><button onClick={() => { setF({ ...s }); setErr({}); }}>Edit</button><button onClick={() => { setSuppliers((l) => l.filter((x) => x.id !== s.id)); toast("Supplier deleted"); }}>Delete</button></td></tr>)}</tbody></table></div>
    </>
  );
}
