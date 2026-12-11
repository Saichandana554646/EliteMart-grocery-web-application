// Elite Rewards (demo rules, because the PRD was not supplied): earn 1 point per Rs 10 paid; 10 points = Rs 1 off at checkout.
// Tier is based on lifetime points earned, so spending points never lowers your tier.
export const TIERS = [
  { name: "Silver", min: 0, freeDeliveryAbove: 499, perk: "Free delivery above ₹499" },
  { name: "Gold", min: 500, freeDeliveryAbove: 299, perk: "Free delivery above ₹299" },
  { name: "Platinum", min: 1500, freeDeliveryAbove: 0, perk: "Free delivery on every order" },
];
export const tierFor = (lifetimePoints = 0) => [...TIERS].reverse().find((t) => lifetimePoints >= t.min) || TIERS[0];
export const nextTier = (lifetimePoints = 0) => TIERS.find((t) => t.min > lifetimePoints) || null;
export const pointsEarned = (amountPaid) => Math.max(0, Math.floor(amountPaid / 10));
export const POINTS_PER_RUPEE = 10; // 10 points = Rs 1
export const REDEEM_CAP = 0.2; // at most 20% of the bill can be paid with points
