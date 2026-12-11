import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ProductImage from "./ProductImage";
import useLocalStorage from "../../hooks/useLocalStorage";
import { useProducts } from "../../context/ProductContext";
import { useStore } from "../../context/StoreContext";
import { matchProduct } from "../../utils/search";
import { formatINR } from "../../utils/format";
import { productImage } from "../../utils/images";

export default function SearchBar({ onDone }) {
  const { categories, getCategory } = useStore();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [recent, setRecent] = useLocalStorage("em_recent_search", []);
  const { products } = useProducts();
  const nav = useNavigate();
  const box = useRef(null);

  useEffect(() => {
    const out = (e) => box.current && !box.current.contains(e.target) && setOpen(false);
    document.addEventListener("mousedown", out);
    return () => document.removeEventListener("mousedown", out);
  }, []);

  const term = q.trim();
  const prodHits = useMemo(() => (term ? products.filter((p) => matchProduct(p, term, getCategory)).slice(0, 5) : []), [term, products, getCategory]);
  const catHits = useMemo(() => (term ? categories.filter((c) => c.name.toLowerCase().includes(term.toLowerCase())).slice(0, 2) : []), [term, categories]);

  const finish = () => { setOpen(false); setQ(""); onDone?.(); };
  const run = (text) => {
    const t = text.trim();
    if (!t) return;
    setRecent((r) => [t, ...r.filter((x) => x.toLowerCase() !== t.toLowerCase())].slice(0, 5));
    nav(`/search?q=${encodeURIComponent(t)}`);
    finish();
  };

  return (
    <div className="searchwrap" ref={box}>
      <form className="searchbar" role="search" onSubmit={(e) => { e.preventDefault(); run(q); }}>
        <i className="bi bi-search" />
        <input value={q} onChange={(e) => { setQ(e.target.value); setOpen(true); }} onFocus={() => setOpen(true)} placeholder='Search "milk", "atta", "Amul"…' aria-label="Search products" />
        {q && <button type="button" className="clear" aria-label="Clear search" onClick={() => setQ("")}><i className="bi bi-x-lg" /></button>}
      </form>
      {open && (term || recent.length > 0) && (
        <div className="suggest">
          {!term && (
            <>
              <div className="suggest-head">Recent searches <button onClick={() => setRecent([])}>Clear</button></div>
              {recent.map((r) => <button key={r} className="suggest-row" onClick={() => run(r)}><i className="bi bi-clock-history" /> {r}</button>)}
            </>
          )}
          {term && catHits.map((c) => <Link key={c.slug} className="suggest-row" to={`/category/${c.slug}`} onClick={finish}><i className="bi bi-grid" /> {c.name} <em>Category</em></Link>)}
          {term && prodHits.map((p) => (
            <Link key={p.id} className="suggest-row" to={`/product/${p.id}`} onClick={() => { setRecent((r) => [term, ...r.filter((x) => x !== term)].slice(0, 5)); finish(); }}>
              <span className="suggest-img"><ProductImage src={productImage(p)} alt="" label={p.brand} /></span>
              <span>{p.name}<small>{p.unit}</small></span><b>{formatINR(p.price)}</b>
            </Link>
          ))}
          {term && prodHits.length === 0 && catHits.length === 0 && <div className="suggest-empty">No matches for “{term}”. Try a different word.</div>}
          {term && prodHits.length > 0 && <button className="suggest-all" onClick={() => run(q)}>See all results for “{term}”</button>}
        </div>
      )}
    </div>
  );
}
