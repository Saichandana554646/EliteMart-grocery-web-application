import { useState } from "react";
import ProductImage from "../components/common/ProductImage";
import { useProducts } from "../context/ProductContext";
import { productImage } from "../utils/images";

// Open /image-review while running the app. Look through every product and its photo, note the ids of wrong ones,
// then run:  npm run drop-images -- <ids>   and add the right photos (see IMAGES-STEPS.md).
export default function ImageReview() {
  const { products } = useProducts();
  const [onlyMissing, setOnlyMissing] = useState(false);
  const list = products.filter((p) => !onlyMissing || !productImage(p));
  const have = products.filter((p) => productImage(p)).length;
  return (
    <>
      <h1 className="page-title">Image review</h1>
      <p>{have} of {products.length} products have a photo. Check each photo matches its name; wrong ones: note the <b>ID</b>.</p>
      <label className="chk"><input type="checkbox" checked={onlyMissing} onChange={(e) => setOnlyMissing(e.target.checked)} /> Show only products without a photo</label>
      <div className="review-grid">
        {list.map((p) => (
          <div key={p.id} className="review-cell">
            <div className="review-img"><ProductImage src={productImage(p)} alt={p.name} label={p.name} /></div>
            <b>#{p.id}</b> <span>{p.name}</span>
          </div>
        ))}
      </div>
    </>
  );
}
