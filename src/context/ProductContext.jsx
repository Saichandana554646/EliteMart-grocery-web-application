import { createContext, useCallback, useContext, useMemo } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import { seedProducts } from "../data/products";

const ProductContext = createContext(null);

export function ProductProvider({ children }) {
  const [products, setProducts] = useLocalStorage("em_products_v2", seedProducts); // admin CRUD edits this in a later phase
  const [recent, setRecent] = useLocalStorage("em_recent", []);
  const getById = useCallback((id) => products.find((p) => p.id === Number(id)), [products]);
  const markViewed = useCallback((id) => setRecent((r) => [id, ...r.filter((x) => x !== id)].slice(0, 10)), [setRecent]);
  const value = useMemo(() => ({
    products, setProducts, getById, markViewed,
    recentProducts: recent.map(getById).filter(Boolean),
  }), [products, setProducts, getById, markViewed, recent]);
  return <ProductContext.Provider value={value}>{children}</ProductContext.Provider>;
}
export const useProducts = () => useContext(ProductContext);
