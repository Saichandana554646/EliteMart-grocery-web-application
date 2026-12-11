// Coupons are stored (and edited in the admin app). type "percent": value % off up to cap (0 = no cap). type "flat": value Rs off.
export const DEFAULT_COUPONS = [
  { code: "WELCOME10", type: "percent", value: 10, cap: 100, min: 199, active: true, desc: "10% off up to ₹100 (min ₹199)" },
  { code: "FRESH50", type: "flat", value: 50, cap: 0, min: 499, active: true, desc: "₹50 off (min ₹499)" },
];
export const couponDiscount = (c, subtotal) => {
  if (!c || !c.active || subtotal < c.min) return 0;
  const d = c.type === "percent" ? Math.round((subtotal * c.value) / 100) : c.value;
  return Math.min(subtotal, c.cap ? Math.min(c.cap, d) : d);
};
export const describeCoupon = (c) => c.desc || `${c.type === "percent" ? c.value + "% off" : "₹" + c.value + " off"} (min ₹${c.min})`;
