import { createContext, useContext, useMemo } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import { categories as seedCategories } from "../data/categories";
import { DEFAULT_COUPONS } from "../utils/coupons";

const StoreContext = createContext(null);
const seedSuppliers = [
  { id: "s1", name: "Fresh Farms Hyderabad", contact: "Ravi Kumar", phone: "9000011111", email: "orders@freshfarms.example", items: "Fruits & vegetables" },
  { id: "s2", name: "Metro Dairy Supplies", contact: "Anita Rao", phone: "9000022222", email: "sales@metrodairy.example", items: "Dairy, bread, eggs" },
];

// Categories, coupons and suppliers shared by the storefront and the admin app (saved in LocalStorage).
export function StoreProvider({ children }) {
  const [categories, setCategories] = useLocalStorage("em_categories", seedCategories);
  const [coupons, setCoupons] = useLocalStorage("em_coupons", DEFAULT_COUPONS);
  const [suppliers, setSuppliers] = useLocalStorage("em_suppliers", seedSuppliers);
  const value = useMemo(() => ({
    categories, setCategories, coupons, setCoupons, suppliers, setSuppliers,
    getCategory: (slug) => categories.find((c) => c.slug === slug),
  }), [categories, coupons, suppliers, setCategories, setCoupons, setSuppliers]);
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}
export const useStore = () => useContext(StoreContext);
