export const LOW_STOCK = 10;
export const dayKey = (iso) => new Date(iso).toLocaleDateString("en-CA"); // YYYY-MM-DD in local time
export const live = (orders) => orders.filter((o) => o.status !== "cancelled");
export const daysUntil = (dateStr) => { if (!dateStr) return null; const t = new Date(); t.setHours(0, 0, 0, 0); return Math.ceil((new Date(dateStr + "T00:00:00") - t) / 86400000); };
export const lastDays = (n) => Array.from({ length: n }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - (n - 1 - i)); return d.toLocaleDateString("en-CA"); });
