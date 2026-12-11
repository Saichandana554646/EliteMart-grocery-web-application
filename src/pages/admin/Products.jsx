import { useState } from "react";
import Modal from "../../components/Modal";
import ProductImage from "../../components/common/ProductImage";
import { useProducts } from "../../context/ProductContext";
import { useStore } from "../../context/StoreContext";
import { useToast } from "../../context/ToastContext";
import { formatINR } from "../../utils/format";
import { GST_SLABS, gstRate } from "../../utils/gst";
import { productImage } from "../../utils/images";
import { fileToDataUrl } from "../../utils/imageUpload";

const blank = (cat) => ({ name: "", brand: "", category: cat, unit: "", price: "", originalPrice: "", stock: "", gst: "", expiry: "", supplierId: "", description: "", image: "" });

export default function AdminProducts() {
  const { products, setProducts } = useProducts(); const { categories, getCategory, suppliers } = useStore(); const toast = useToast();
  const [q, setQ] = useState(""); const [cat, setCat] = useState(""); const [edit, setEdit] = useState(null); const [del, setDel] = useState(null);
  const [f, setF] = useState(null); const [err, setErr] = useState({});
  const rows = products.filter((p) => (!cat || p.category === cat) && (!q || `${p.id} ${p.name} ${p.brand}`.toLowerCase().includes(q.toLowerCase())));
  const open = (p) => { setEdit(p || "new"); setErr({}); setF(p ? { ...p, gst: p.gst ?? "", expiry: p.expiry || "", supplierId: p.supplierId || "", image: p.image || "" } : blank(categories[0]?.slug || "")); };
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));
  const pick = async (e) => { try { const url = await fileToDataUrl(e.target.files[0]); setF((s) => ({ ...s, image: url })); } catch (x) { toast(x.message, "err"); } e.target.value = ""; };

  const save = (e) => {
    e.preventDefault();
    const x = {}; const price = Number(f.price), mrp = Number(f.originalPrice || f.price), stock = Number(f.stock);
    if (f.name.trim().length < 2) x.name = "Enter a product name";
    if (!f.category) x.category = "Choose a category";
    if (!f.unit.trim()) x.unit = "Enter the pack size, e.g. 500 g";
    if (!(price > 0)) x.price = "Price must be more than 0";
    if (mrp < price) x.originalPrice = "MRP cannot be below the selling price";
    if (!Number.isInteger(stock) || stock < 0) x.stock = "Stock must be a whole number, 0 or more";
    setErr(x); if (Object.keys(x).length) return;
    const base = { ...f, name: f.name.trim(), brand: f.brand.trim() || "Elite", unit: f.unit.trim(), price, originalPrice: mrp, discount: Math.round(((mrp - price) / mrp) * 100), stock,
      gst: f.gst === "" ? undefined : Number(f.gst), expiry: f.expiry || undefined, supplierId: f.supplierId || undefined, image: f.image || null };
    const next = edit === "new"
      ? [...products, { ...base, id: Math.max(0, ...products.map((p) => p.id)) + 1, rating: 4.2, popularity: 50, isNew: true, description: f.description.trim() || `${base.name}. Quality checked and delivered fresh.` }]
      : products.map((p) => (p.id === edit.id ? { ...p, ...base, description: f.description.trim() || p.description } : p));
    if (JSON.stringify(next).length > 4_300_000) return toast("Browser storage is nearly full. Use smaller photos or remove some.", "err");
    setProducts(next); setEdit(null); toast(edit === "new" ? "Product added" : "Product updated");
  };
  const err1 = (k) => err[k] && <small className="err-txt">{err[k]}</small>;

  return (
    <>
      <div className="adm-row"><h1 className="adm-title">Products <small className="muted">({products.length})</small></h1><button className="btn-brand" onClick={() => open()}><i className="bi bi-plus-lg" /> Add product</button></div>
      <div className="adm-tools"><input placeholder="Search name, brand or ID" value={q} onChange={(e) => setQ(e.target.value)} /><select value={cat} onChange={(e) => setCat(e.target.value)}><option value="">All categories</option>{categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}</select></div>
      <div className="tbl-wrap"><table className="adm-table"><thead><tr><th>Photo</th><th>ID</th><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>GST</th><th /></tr></thead>
        <tbody>{rows.map((p) => (
          <tr key={p.id}><td><div className="mi-img"><ProductImage src={productImage(p)} alt={p.name} label={p.name} /></div></td><td>{p.id}</td><td><b>{p.name}</b><br /><small className="muted">{p.unit}</small></td><td>{getCategory(p.category)?.name || p.category}</td><td>{formatINR(p.price)} <small className="muted"><s>{formatINR(p.originalPrice)}</s></small></td><td className={p.stock <= 10 ? "err-txt" : ""}>{p.stock}</td><td>{gstRate(p)}%</td>
            <td className="tbl-act">{del === p.id ? <><button onClick={() => { setProducts((l) => l.filter((x) => x.id !== p.id)); setDel(null); toast("Product deleted"); }}>Confirm delete</button><button onClick={() => setDel(null)}>No</button></> : <><button onClick={() => open(p)}>Edit</button><button onClick={() => setDel(p.id)}>Delete</button></>}</td></tr>))}</tbody></table>
        {!rows.length && <p className="muted pad">No products match.</p>}</div>

      {edit && f && (
        <Modal title={edit === "new" ? "Add product" : `Edit: ${edit.name}`} onClose={() => setEdit(null)} wide>
          <form onSubmit={save} noValidate className="prod-form">
            <div className="photo-box">
              <div className="photo-prev"><ProductImage src={f.image || null} alt="Product photo preview" label="No photo yet" /></div>
              <label className="btn-ghost file-btn"><i className="bi bi-upload" /> Upload photo<input type="file" accept="image/*" onChange={pick} hidden /></label>
              <label className="fld">…or photo link (https)<input value={f.image.startsWith("data:") ? "" : f.image} onChange={(e) => setF((s) => ({ ...s, image: e.target.value.trim() }))} placeholder="https://…" /></label>
              {f.image && <button type="button" className="link-btn" onClick={() => setF((s) => ({ ...s, image: "" }))}>Remove photo</button>}
              <small className="muted">Photos you upload are shrunk and saved in this browser, and show on the storefront at once.</small>
            </div>
            <div className="grid2">
              <label className={`fld ${err.name ? "bad" : ""}`}>Name<input value={f.name} onChange={set("name")} />{err1("name")}</label>
              <label className="fld">Brand<input value={f.brand} onChange={set("brand")} /></label>
              <label className={`fld ${err.category ? "bad" : ""}`}>Category<select value={f.category} onChange={set("category")}>{categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}</select>{err1("category")}</label>
              <label className={`fld ${err.unit ? "bad" : ""}`}>Pack size<input value={f.unit} onChange={set("unit")} placeholder="500 g" />{err1("unit")}</label>
              <label className={`fld ${err.price ? "bad" : ""}`}>Selling price (₹)<input type="number" min="0" step="0.5" value={f.price} onChange={set("price")} />{err1("price")}</label>
              <label className={`fld ${err.originalPrice ? "bad" : ""}`}>MRP (₹)<input type="number" min="0" step="0.5" value={f.originalPrice} onChange={set("originalPrice")} />{err1("originalPrice")}</label>
              <label className={`fld ${err.stock ? "bad" : ""}`}>Stock<input type="number" min="0" value={f.stock} onChange={set("stock")} />{err1("stock")}</label>
              <label className="fld">GST %<select value={f.gst} onChange={set("gst")}><option value="">Default for category</option>{GST_SLABS.map((g) => <option key={g} value={g}>{g}%</option>)}</select></label>
              <label className="fld">Expiry date<input type="date" value={f.expiry} onChange={set("expiry")} /></label>
              <label className="fld">Supplier<select value={f.supplierId} onChange={set("supplierId")}><option value="">None</option>{suppliers.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select></label>
            </div>
            <label className="fld">Description<textarea rows={2} value={f.description} onChange={set("description")} /></label>
            <div className="row-gap"><button className="btn-brand" type="submit">Save product</button><button type="button" className="btn-ghost" onClick={() => setEdit(null)}>Cancel</button></div>
          </form>
        </Modal>
      )}
    </>
  );
}
