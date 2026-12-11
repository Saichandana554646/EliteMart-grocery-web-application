import { useMemo } from "react";
import { Link } from "react-router-dom";
import Carousel from "../components/common/Carousel";
import CategoryCard from "../components/common/CategoryCard";
import ProductRow from "../components/common/ProductRow";
import ScrollRow from "../components/common/ScrollRow";
import { banners } from "../data/banners";
import { useStore } from "../context/StoreContext";
import { useProducts } from "../context/ProductContext";

const inCats = (list, slugs) => list.filter((p) => slugs.includes(p.category) && p.stock > 0).slice(0, 10);

export default function Home() {
  const { categories } = useStore();
  const { products, recentProducts } = useProducts();
  const rows = useMemo(() => {
    const live = products.filter((p) => p.stock > 0);
    return {
      best: [...live].sort((a, b) => b.popularity - a.popularity).slice(0, 10),
      deals: [...live].sort((a, b) => b.discount - a.discount).slice(0, 10),
      trending: [...live].sort((a, b) => Number(b.isNew) * 50 + b.popularity - (Number(a.isNew) * 50 + a.popularity)).slice(0, 10),
      rec: [...live].sort((a, b) => b.rating - a.rating).slice(0, 10),
    };
  }, [products]);
  const count = (slug) => products.filter((p) => p.category === slug).length;

  return (
    <>
      <Carousel slides={banners} />
      <section className="section">
        <div className="section-head"><h2>Shop by category</h2><Link to="/categories">See all <i className="bi bi-chevron-right" /></Link></div>
        <ScrollRow>{categories.map((c) => <div className="row-item cat" key={c.slug}><CategoryCard category={c} count={count(c.slug)} /></div>)}</ScrollRow>
      </section>
      <ProductRow title="Trending now" products={rows.trending} to="/products?sort=new" />
      <ProductRow title="Best sellers" products={rows.best} to="/products?sort=popularity" />
      <ProductRow title="Grocery essentials" products={inCats(products, ["rice-atta-dal", "oil-ghee-masala"])} to="/category/rice-atta-dal" />
      <ProductRow title="Fresh fruits & vegetables" products={inCats(products, ["fruits-vegetables"])} to="/category/fruits-vegetables" />
      <ProductRow title="Dairy, bread & eggs" products={inCats(products, ["dairy-bread-eggs"])} to="/category/dairy-bread-eggs" />
      <ProductRow title="Snacks & beverages" products={inCats(products, ["snacks-munchies", "cold-drinks-juices"])} to="/category/snacks-munchies" />
      <ProductRow title="Personal care" products={inCats(products, ["personal-care", "bath-body"])} to="/category/personal-care" />
      <ProductRow title="Household essentials" products={inCats(products, ["household", "cleaning"])} to="/category/household" />
      <ProductRow title="Beauty & wellness" products={inCats(products, ["beauty-cosmetics", "health-wellness"])} to="/category/beauty-cosmetics" />
      <ProductRow title="Featured deals & discounts" products={rows.deals} to="/offers" />
      <ProductRow title="Recommended for you" products={rows.rec} to="/products?sort=rating" />
      <ProductRow title="Recently viewed" products={recentProducts} />
      <section className="app-banner">
        <div><h2>Shop faster with the EliteMart app</h2><p>Coming soon as a demo concept. Browse the full catalogue right here in the meantime.</p></div>
        <Link to="/categories" className="btn-light">Browse categories</Link>
      </section>
    </>
  );
}
