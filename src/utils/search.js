// A product matches when every typed word appears in its name, brand or category name.
export const matchProduct = (p, q, getCategory = () => null) => {
  const hay = `${p.name} ${p.brand} ${getCategory(p.category)?.name || ""}`.toLowerCase();
  return q.toLowerCase().split(/\s+/).filter(Boolean).every((w) => hay.includes(w));
};
