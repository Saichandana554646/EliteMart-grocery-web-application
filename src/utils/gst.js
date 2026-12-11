// Prices in the shop are MRP-style, i.e. GST is already included. Invoices split the included tax out (CGST + SGST for in-state sales).
const DEFAULTS = { "fruits-vegetables": 0, "dairy-bread-eggs": 5, "rice-atta-dal": 5, "oil-ghee-masala": 5, "tea-coffee": 5, "snacks-munchies": 12, "breakfast-sauces": 12, "instant-frozen": 12, "bakery-biscuits": 12, "baby-care": 12, "health-wellness": 12 };
export const GST_SLABS = [0, 5, 12, 18, 28];
export const gstRate = (p) => (typeof p.gst === "number" ? p.gst : DEFAULTS[p.category] ?? 18);
export const splitGst = (inclusive, rate) => { const taxable = inclusive / (1 + rate / 100); const tax = inclusive - taxable; return { taxable, tax, cgst: tax / 2, sgst: tax / 2 }; };
export const SELLER = { name: "EliteMart Retail Pvt. Ltd.", addr: "Plot 12, Madhapur, Hyderabad, Telangana 500081", gstin: "36ABCDE1234F1Z5 (sample GSTIN for demo)" };
