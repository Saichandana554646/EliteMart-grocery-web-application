import { DELIVERY_CHARGE, FREE_DELIVERY_ABOVE } from "./delivery";
import { POINTS_PER_RUPEE } from "./rewards";
import { DEFAULT_COUPONS, couponDiscount } from "./coupons";

export const HANDLING_FEE = 5;
// lines = [{ product, qty }]. opts = { tier, pointsRedeemed }. Returns every number the cart / checkout screens need.
export function calcTotals(lines, couponCode, opts = {}) {
  const freeAbove = opts.tier ? opts.tier.freeDeliveryAbove : FREE_DELIVERY_ABOVE;
  const subtotal = lines.reduce((s, l) => s + l.product.price * l.qty, 0);
  const mrpTotal = lines.reduce((s, l) => s + l.product.originalPrice * l.qty, 0);
  const coupon = (opts.coupons || DEFAULT_COUPONS).find((c) => c.code === couponCode);
  const couponOff = couponDiscount(coupon, subtotal);
  const delivery = lines.length === 0 || subtotal >= freeAbove ? 0 : DELIVERY_CHARGE;
  const handling = lines.length ? HANDLING_FEE : 0;
  const pointsDiscount = Math.floor((opts.pointsRedeemed || 0) / POINTS_PER_RUPEE);
  return {
    subtotal, savings: mrpTotal - subtotal, couponDiscount: couponOff, pointsDiscount, delivery, handling, freeAbove,
    total: Math.max(0, subtotal - couponOff - pointsDiscount + delivery + handling),
    count: lines.reduce((n, l) => n + l.qty, 0),
  };
}
