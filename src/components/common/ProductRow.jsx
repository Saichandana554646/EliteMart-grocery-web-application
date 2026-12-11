import { Link } from "react-router-dom";
import ProductCard from "./ProductCard";
import ScrollRow from "./ScrollRow";

// A titled, horizontally scrolling row of products with a "See all" link.
export default function ProductRow({ title, products, to }) {
  if (!products.length) return null;
  return (
    <section className="section">
      <div className="section-head"><h2>{title}</h2>{to && <Link to={to}>See all <i className="bi bi-chevron-right" /></Link>}</div>
      <ScrollRow>{products.map((p) => <div className="row-item" key={p.id}><ProductCard product={p} /></div>)}</ScrollRow>
    </section>
  );
}
