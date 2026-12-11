import { Link } from "react-router-dom";
import CategoryCard from "../components/common/CategoryCard";
import PageBanner from "../components/common/PageBanner";
import { pageKeys } from "../data/backdrops";
import { useStore } from "../context/StoreContext";
import { useProducts } from "../context/ProductContext";

export default function Categories() {
  const { categories } = useStore();
  const { products } = useProducts();
  return (
    <section className="section">
      <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link> / Categories</nav>
      <PageBanner title="Shop by Categories" subtitle="Everything you need, all in one place." keys={pageKeys.categories} />
      <div className="cat-grid big">
        {categories.map((c) => <CategoryCard key={c.slug} category={c} count={products.filter((p) => p.category === c.slug).length} />)}
      </div>
    </section>
  );
}
