import { useState } from "react";
import { useProducts } from "../../context/ProductContext";
import { useStore } from "../../context/StoreContext";
import { useToast } from "../../context/ToastContext";

const slugify = (s) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export default function AdminCategories() {
  const { categories, setCategories } = useStore(); const { products } = useProducts(); const toast = useToast();
  const [f, setF] = useState(null); const [err, setErr] = useState("");
  const count = (slug) => products.filter((p) => p.category === slug).length;
  const save = (e) => {
    e.preventDefault();
    if (f.name.trim().length < 2) return setErr("Enter a category name");
    const slug = f.slug || slugify(f.name);
    if (!f.slug && categories.some((c) => c.slug === slug)) return setErr("A category with this name already exists");
    const item = { slug, name: f.name.trim(), desc: f.desc.trim(), kw: f.kw || "" };
    setCategories((l) => (f.slug ? l.map((c) => (c.slug === f.slug ? { ...c, ...item } : c)) : [...l, item]));
    toast(f.slug ? "Category updated" : "Category added"); setF(null); setErr("");
  };
  const remove = (c) => {
    if (count(c.slug)) return toast(`Move or delete its ${count(c.slug)} products first.`, "err");
    setCategories((l) => l.filter((x) => x.slug !== c.slug)); toast("Category deleted");
  };
  return (
    <>
      <div className="adm-row"><h1 className="adm-title">Categories</h1>{!f && <button className="btn-brand" onClick={() => setF({ name: "", desc: "", slug: "" })}><i className="bi bi-plus-lg" /> Add category</button>}</div>
      {f && <form className="adm-card" onSubmit={save} noValidate><label className="fld">Name<input value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></label><label className="fld">Description<input value={f.desc} onChange={(e) => setF({ ...f, desc: e.target.value })} /></label>{err && <p className="err-txt">{err}</p>}<div className="row-gap"><button className="btn-brand">Save</button><button type="button" className="btn-ghost" onClick={() => { setF(null); setErr(""); }}>Cancel</button></div></form>}
      <div className="tbl-wrap"><table className="adm-table"><thead><tr><th>Name</th><th>Link</th><th>Products</th><th /></tr></thead>
        <tbody>{categories.map((c) => <tr key={c.slug}><td><b>{c.name}</b><br /><small className="muted">{c.desc}</small></td><td><small>/category/{c.slug}</small></td><td>{count(c.slug)}</td><td className="tbl-act"><button onClick={() => setF({ ...c })}>Edit</button><button onClick={() => remove(c)}>Delete</button></td></tr>)}</tbody></table></div>
    </>
  );
}
