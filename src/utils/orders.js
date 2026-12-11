// Order status is simulated from elapsed time so the tracking page "moves" in a demo.
// An admin override (order.adminStatus, set in the admin phase) always wins.
export const STAGES = [
  { key: "placed", label: "Order placed", icon: "bi-receipt", after: 0 },
  { key: "packed", label: "Packed", icon: "bi-box-seam", after: 60 },
  { key: "out_for_delivery", label: "Out for delivery", icon: "bi-bicycle", after: 180 },
  { key: "delivered", label: "Delivered", icon: "bi-check2-circle", after: 360 },
];
export const effectiveStatus = (order, now = Date.now()) => {
  if (order.status === "cancelled") return "cancelled";
  if (order.adminStatus) return order.adminStatus;
  const secs = (now - new Date(order.createdAt).getTime()) / 1000;
  return [...STAGES].reverse().find((s) => secs >= s.after).key;
};
export const canCancel = (order) => ["placed", "packed"].includes(effectiveStatus(order));
export const stageIndex = (key) => STAGES.findIndex((s) => s.key === key);
export const statusLabel = (key) => (key === "cancelled" ? "Cancelled" : STAGES.find((s) => s.key === key)?.label || key);
