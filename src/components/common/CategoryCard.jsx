import { Link } from "react-router-dom";
import ProductImage from "./ProductImage";
import { useProducts } from "../../context/ProductContext";
import { categoryImage } from "../../utils/images";

export default function CategoryCard({ category: c, count }) {
  const { products } = useProducts();
  return (
    <Link to={`/category/${c.slug}`} className="ccard">
      <div className="ccard-img"><ProductImage src={categoryImage(c.slug, products)} alt={c.name} label={c.name} /></div>
      <strong>{c.name}</strong>
      {count !== undefined && <small>{count} items</small>}
    </Link>
  );
}
