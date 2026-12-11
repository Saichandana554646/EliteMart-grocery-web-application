// Simulated delivery rules (this is a demo project, not a real delivery promise).
export const FREE_DELIVERY_ABOVE = 499;
export const DELIVERY_CHARGE = 29;
export const ETA_MINUTES = 30;

// Demo rule: only Hyderabad PIN codes (starting with 500) are "serviceable".
export const isServiceable = (city, pin) => city === "Hyderabad" && /^500\d{3}$/.test(pin || "");
export const deliveryCharge = (subtotal) => (subtotal >= FREE_DELIVERY_ABOVE || subtotal === 0 ? 0 : DELIVERY_CHARGE);
