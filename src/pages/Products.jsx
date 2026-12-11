import { useEffect, useMemo, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import ProductCard from "../components/common/ProductCard";
import PageBanner from "../components/common/PageBanner";
import { keysForCategory, pageKeys } from "../data/backdrops";
import { useProducts } from "../context/ProductContext";
import { useStore } from "../context/StoreContext";
import { matchProduct } from "../utils/search";
import NotFound from "./NotFound";

const PAGE = 12;
const SORTS = { popularity: "Popularity", plow: "Price: Low to High", phigh: "Price: High to Low", rating: "Customer Ratings", new: "New Arrivals", discount: "Discount" };
const fresh = { brands: [], price: null, minDiscount: 0, minRating: 0, inStock: false };

// One reusable listing page: category (/category/:slug), search (?q=), all products and offers.
export default function Products({ preset }) {
  const { categories, getCategory } = useStore();
  const { slug } = useParams();
  const [sp] = useSearchParams();
  const q = sp.get("q") || "";
  const { products } = useProducts();
  const cat = getCategory(slug);
  const [f, setF] = useState(fresh);
  const [sort, setSort] = useState(preset === "offers" ? "discount" : sp.get("sort") || "popularity");
  const [shown, setShown] = useState(PAGE);
  const [panel, setPanel] = useState(false);
  const [loading, setLoading] = useState(true);

  // Reset filters and show a short skeleton when the page context changes.
  useEffect(() => {
    setF(fresh); setShown(PAGE); setLoading(true);
    const t = setTimeout(() => setLoading(false), 350);
    return () => clearTimeout(t);
  }, [slug, q, preset]);
  useEffect(() => { setShown(PAGE); }, [f, sort]);

  const base = useMemo(() => products.filter((p) =>
    (!slug || p.category === slug) && (!q || matchProduct(p, q, getCategory)) && (preset !== "offers" || p.discount >= 10)), [products, slug, q, preset, getCategory]);
  const brands = useMemo(() => [...new Set(base.map((p) => p.brand))].sort(), [base]);
  const maxP = Math.max(100, ...base.map((p) => p.price));
  const price = f.price ?? maxP;

  const list = useMemo(() => {
    const out = base.filter((p) => (!f.brands.length || f.brands.includes(p.brand)) && p.price <= price
      && p.discount >= f.minDiscount && p.rating >= f.minRating && (!f.inStock || p.stock > 0));
    const by = {
      popularity: (a, b) => b.popularity - a.popularity, plow: (a, b) => a.price - b.price, phigh: (a, b) => b.price - a.price,
      rating: (a, b) => b.rating - a.rating, new: (a, b) => Number(b.isNew) - Number(a.isNew) || b.id - a.id, discount: (a, b) => b.discount - a.discount,
    };
    return out.sort(by[sort]);
  }, [base, f, price, sort]);

  if (slug && !cat) return <NotFound />;
  const title = q ? `Results for “${q}”` : preset === "offers" ? "Offers & Deals" : cat ? cat.name : "All Products";
  const toggleBrand = (b) => setF((x) => ({ ...x, brands: x.brands.includes(b) ? x.brands.filter((y) => y !== b) : [...x.brands, b] }));
  const dirty = f.brands.length || f.price !== null || f.minDiscount || f.minRating || f.inStock;

  const filters = (
    <aside className={`filters ${panel ? "open" : ""}`} aria-label="Filters">
      <div className="filters-head"><h3>Filters</h3>{dirty ? <button onClick={() => setF(fresh)}>Reset</button> : null}<button className="only-mobile" onClick={() => setPanel(false)} aria-label="Close filters"><i className="bi bi-x-lg" /></button></div>
      <fieldset><legend>Category</legend>
        <div className="cat-links">{categories.map((c) => <Link key={c.slug} className={c.slug === slug ? "on" : ""} to={`/category/${c.slug}`} onClick={() => setPanel(false)}>{c.name}</Link>)}</div>
      </fieldset>
      <fieldset><legend>Brand</legend>
        {brands.map((b) => <label key={b}><input type="checkbox" checked={f.brands.includes(b)} onChange={() => toggleBrand(b)} /> {b}</label>)}
      </fieldset>
      <fieldset><legend>Price up to ₹{price}</legend>
        <input type="range" min="10" max={maxP} value={price} onChange={(e) => setF({ ...f, price: +e.target.value })} aria-label="Maximum price" />
      </fieldset>
      <fieldset><legend>Discount</legend>
        {[0, 10, 20].map((d) => <label key={d}><input type="radio" name="disc" checked={f.minDiscount === d} onChange={() => setF({ ...f, minDiscount: d })} /> {d ? `${d}% or more` : "Any"}</label>)}
      </fieldset>
      <fieldset><legend>Rating</legend>
        {[0, 4, 4.5].map((r) => <label key={r}><input type="radio" name="rate" checked={f.minRating === r} onChange={() => setF({ ...f, minRating: r })} /> {r ? `${r}★ & above` : "Any"}</label>)}
      </fieldset>
      <fieldset><legend>Availability</legend>
        <label><input type="checkbox" checked={f.inStock} onChange={(e) => setF({ ...f, inStock: e.target.checked })} /> In stock only</label>
      </fieldset>
      <button className="btn-brand only-mobile" onClick={() => setPanel(false)}>Show {list.length} items</button>
    </aside>
  );

  const bannerKeys = cat ? keysForCategory(slug) : preset === "offers" ? pageKeys.offers : null;
  const Title = bannerKeys ? "h2" : "h1";
  return (
    <section className="section">
      <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link> / <Link to="/categories">Categories</Link>{cat && <> / {cat.name}</>}{q && <> / Search</>}</nav>
      {bannerKeys && <PageBanner title={title} subtitle={cat ? cat.desc : "Best prices of the day on your daily essentials."} keys={bannerKeys} />}
      <div className="list-head">
        <div><Title className="page-title">{title}</Title><p className="muted">{loading ? "Loading…" : `${list.length} products`}{cat ? ` · ${cat.desc}` : ""}</p></div>
        <div className="list-tools">
          <button className="btn-ghost only-mobile" onClick={() => setPanel(true)}><i className="bi bi-sliders" /> Filters</button>
          <label className="sort">Sort by <select value={sort} onChange={(e) => setSort(e.target.value)}>{Object.entries(SORTS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
        </div>
      </div>
      <div className="list-layout">
        {filters}
        {panel && <div className="drawer-backdrop" onClick={() => setPanel(false)} />}
        <div>
          {loading ? <div className="pgrid">{Array.from({ length: 8 }, (_, i) => <div key={i} className="skeleton" />)}</div>
            : list.length === 0 ? (
              <div className="empty-state"><i className="bi bi-search big-ico" /><h2>No products found</h2><p>Try removing a filter{q ? " or searching for something else" : ""}.</p>
                <div className="empty-actions">{dirty ? <button className="btn-brand" onClick={() => setF(fresh)}>Reset filters</button> : null}<Link className="btn-ghost" to="/categories">Browse categories</Link></div></div>
            ) : (
              <>
                <div className="pgrid">{list.slice(0, shown).map((p) => <ProductCard key={p.id} product={p} />)}</div>
                {shown < list.length && <div className="center"><button className="btn-ghost" onClick={() => setShown(shown + PAGE)}>Load more ({list.length - shown} left)</button></div>}
              </>
            )}
        </div>
      </div>
    </section>
  );
}
