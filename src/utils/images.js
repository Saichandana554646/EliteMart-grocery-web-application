import manifest from "../data/imageManifest.json";

// Photos live in /public/images/products and are listed in imageManifest.json.
// If a product is not listed, /images/products/<id>.jpg is tried automatically (any of jpg/jpeg/png/webp/img also works).
// ALIAS: product id -> other file names to try. Bananas are product 2, so a file called 1.jpg / 1.webp / 1.img also shows on Fresh Bananas.
export const ALIAS = { 2: [1] };
export const productImage = (p) => p.image || manifest.products[p.id] || `/images/products/${p.id}.jpg`;
export const backdropImage = (key) => manifest.backdrops[key] || null;
export const categoryImage = (slug, products) => {
  const hit = products.find((p) => p.category === slug && productImage(p));
  return hit ? productImage(hit) : null;
};
