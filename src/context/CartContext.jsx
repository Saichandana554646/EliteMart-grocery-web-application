import { createContext, useContext, useMemo } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import { useProducts } from "./ProductContext";
import { useAuth } from "./AuthContext";
import { tierFor } from "../utils/rewards";
import { calcTotals } from "../utils/calculations";
import { useStore } from "./StoreContext";

const CartContext = createContext(null);

// Safeguard: items are added ONLY by a real person's click / tap / key press.
// Anything that tries to add automatically (page load, re-render, effect) is ignored.
let lastGesture = 0; const lastAdd = {};
if (typeof window !== "undefined") {
  ["click", "keydown", "touchend", "pointerup"].forEach((ev) => window.addEventListener(ev, (e) => { if (e.isTrusted) lastGesture = Date.now(); }, true));
}
const userInitiated = (id) => {
  if (Date.now() - lastGesture > 1000) return false;          // no recent real click => not allowed
  if (Date.now() - (lastAdd[id] || 0) < 250) return false;    // same item twice within 0.25s = accidental double fire
  lastAdd[id] = Date.now(); return true;
};

export function CartProvider({ children }) {
  const { getById } = useProducts();
  const { user } = useAuth();
  const { coupons } = useStore();
  const tier = tierFor(user?.lifetimePoints || 0);
  const [items, setItems] = useLocalStorage("em_cart", []); // [{ id, qty }]
  const [coupon, setCoupon] = useLocalStorage("em_coupon", "");

  const lines = useMemo(
    () => items.map((i) => ({ product: getById(i.id), qty: i.qty })).filter((l) => l.product),
    [items, getById]
  );
  const totals = useMemo(() => calcTotals(lines, coupon, { tier, coupons }), [lines, coupon, tier, coupons]);

  const api = {
    lines, totals, coupon, tier, coupons,
    qtyOf: (id) => items.find((i) => i.id === id)?.qty || 0,
    add: (id, qty = 1) => { if (!userInitiated(id)) return; setItems((list) => {
      const found = list.find((i) => i.id === id);
      return found ? list.map((i) => (i.id === id ? { ...i, qty: Math.min(i.qty + qty, 20) } : i)) : [...list, { id, qty }];
    }); },
    setQty: (id, qty) => setItems((list) => (qty <= 0 ? list.filter((i) => i.id !== id) : list.map((i) => (i.id === id ? { ...i, qty: Math.min(qty, 20) } : i)))),
    remove: (id) => setItems((list) => list.filter((i) => i.id !== id)),
    clear: () => { setItems([]); setCoupon(""); },
    applyCoupon: (code) => {
      const c = code.trim().toUpperCase();
      const found = coupons.find((x) => x.code === c);
      if (!found || !found.active) return { ok: false, msg: "Invalid coupon code." };
      if (totals.subtotal < found.min) return { ok: false, msg: `Add items worth ₹${found.min} to use ${c}.` };
      setCoupon(c);
      return { ok: true, msg: `${c} applied.` };
    },
    removeCoupon: () => setCoupon(""),
  };
  return <CartContext.Provider value={api}>{children}</CartContext.Provider>;
}
export const useCart = () => useContext(CartContext);
