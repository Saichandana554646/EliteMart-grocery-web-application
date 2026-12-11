import { createContext, useContext, useMemo } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import { useProducts } from "./ProductContext";
import { useAuth } from "./AuthContext";
import { productImage } from "../utils/images";
import { canCancel } from "../utils/orders";
import { pointsEarned } from "../utils/rewards";
import { gstRate } from "../utils/gst";

const OrderContext = createContext(null);

// One shared list of orders: customers see their own, the admin app (Phase 5) sees all of them.
export function OrderProvider({ children }) {
  const [orders, setOrders] = useLocalStorage("em_orders", []);
  const { products, setProducts } = useProducts();
  const { adjustPoints } = useAuth();

  const value = useMemo(() => ({
    orders,
    getOrder: (id) => orders.find((o) => o.id === id),
    ordersOf: (userId) => orders.filter((o) => o.userId === userId).sort((a, b) => b.createdAt.localeCompare(a.createdAt)),

    // Returns { ok, order } or { ok:false, msg }. Checks stock, reduces inventory, saves the order, updates reward points.
    placeOrder({ user, lines, totals, coupon, address, payment, pointsRedeemed }) {
      for (const l of lines) {
        const live = products.find((p) => p.id === l.product.id);
        if (!live || live.stock < l.qty) return { ok: false, msg: `${l.product.name}: only ${live?.stock || 0} left in stock.` };
      }
      const earned = pointsEarned(totals.total);
      const order = {
        id: "EM" + Date.now().toString(36).toUpperCase(),
        userId: user.id, customerName: address.name, customerEmail: user.email, phone: address.phone,
        items: lines.map((l) => ({ id: l.product.id, name: l.product.name, unit: l.product.unit, price: l.product.price, qty: l.qty, gst: gstRate(l.product), category: l.product.category, image: productImage(l.product) })),
        totals: { subtotal: totals.subtotal, couponDiscount: totals.couponDiscount, pointsDiscount: totals.pointsDiscount, delivery: totals.delivery, handling: totals.handling, savings: totals.savings, total: totals.total },
        coupon: totals.couponDiscount > 0 ? coupon : "", address, payment,
        status: "placed", createdAt: new Date().toISOString(), pointsEarned: earned, pointsRedeemed,
      };
      setProducts((list) => list.map((p) => { const l = lines.find((x) => x.product.id === p.id); return l ? { ...p, stock: p.stock - l.qty } : p; }));
      setOrders((list) => [order, ...list]);
      adjustPoints(user.id, earned - pointsRedeemed, earned);
      return { ok: true, order };
    },

    // Customer cancellation: restock items, give back redeemed points, take back earned points.
    cancelOrder(id, force = false) {
      const o = orders.find((x) => x.id === id);
      if (!o || o.status === "cancelled" || (!force && !canCancel(o))) return { ok: false, msg: "This order can no longer be cancelled." };
      setOrders((list) => list.map((x) => (x.id === id ? { ...x, status: "cancelled", cancelledAt: new Date().toISOString() } : x)));
      setProducts((list) => list.map((p) => { const it = o.items.find((i) => i.id === p.id); return it ? { ...p, stock: p.stock + it.qty } : p; }));
      if (o.userId) adjustPoints(o.userId, o.pointsRedeemed - o.pointsEarned, -o.pointsEarned);
      return { ok: true };
    },
    // Shop-counter sale made in the admin POS: stock is reduced, the order is saved as already delivered.
    createPosSale({ lines, customer, method, discount = 0 }) {
      for (const l of lines) {
        const live = products.find((p) => p.id === l.product.id);
        if (!live || live.stock < l.qty) return { ok: false, msg: `${l.product.name}: only ${live?.stock || 0} left in stock.` };
      }
      const subtotal = lines.reduce((s, l) => s + l.product.price * l.qty, 0);
      const total = Math.max(0, subtotal - discount);
      const order = {
        id: "POS" + Date.now().toString(36).toUpperCase(), source: "pos", userId: null,
        customerName: customer.name || "Walk-in customer", customerEmail: "", phone: customer.phone || "",
        items: lines.map((l) => ({ id: l.product.id, name: l.product.name, unit: l.product.unit, price: l.product.price, qty: l.qty, gst: gstRate(l.product), category: l.product.category, image: productImage(l.product) })),
        totals: { subtotal, couponDiscount: discount, pointsDiscount: 0, delivery: 0, handling: 0, savings: 0, total },
        coupon: "", address: { name: customer.name || "Walk-in customer", phone: customer.phone || "", line1: "In-store sale", area: "", city: "Hyderabad", pin: "" },
        payment: { method, status: "Paid", ref: "POS" }, status: "placed", adminStatus: "delivered",
        createdAt: new Date().toISOString(), pointsEarned: 0, pointsRedeemed: 0,
      };
      setProducts((list) => list.map((p) => { const l = lines.find((x) => x.product.id === p.id); return l ? { ...p, stock: p.stock - l.qty } : p; }));
      setOrders((list) => [order, ...list]);
      return { ok: true, order };
    },
    setOrders,
  }), [orders, products, setOrders, setProducts, adjustPoints]);

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
}
export const useOrders = () => useContext(OrderContext);
