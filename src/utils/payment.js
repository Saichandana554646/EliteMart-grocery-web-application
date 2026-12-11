// SIMULATED payments only. No real money moves and no card data is stored (only the last 4 digits).
// Test values: UPI "demo@upi" succeeds, "fail@upi" is declined. Card 4111 1111 1111 1111 succeeds, 4000 0000 0000 0002 is declined.
export const validUpi = (v) => /^[a-zA-Z0-9._-]{2,}@[a-zA-Z]{2,}$/.test((v || "").trim());
export const luhn = (num) => {
  const d = num.replace(/\s/g, "");
  if (!/^\d{13,19}$/.test(d)) return false;
  let sum = 0;
  [...d].reverse().forEach((c, i) => { let n = +c; if (i % 2) { n *= 2; if (n > 9) n -= 9; } sum += n; });
  return sum % 10 === 0;
};
export const validExpiry = (v) => {
  const m = /^(\d{2})\s*\/\s*(\d{2})$/.exec(v || "");
  if (!m) return false;
  const mm = +m[1], yy = 2000 + +m[2];
  if (mm < 1 || mm > 12) return false;
  const now = new Date();
  return yy > now.getFullYear() || (yy === now.getFullYear() && mm >= now.getMonth() + 1);
};
export const validCvv = (v) => /^\d{3,4}$/.test(v || "");

export function validatePayment(method, f) {
  const e = {};
  if (method === "upi" && !validUpi(f.upi)) e.upi = "Enter a valid UPI ID, e.g. name@bank";
  if (method === "card") {
    if (!luhn(f.number || "")) e.number = "Enter a valid card number";
    if (!(f.name || "").trim()) e.name = "Enter the name on the card";
    if (!validExpiry(f.expiry)) e.expiry = "Use a future date as MM/YY";
    if (!validCvv(f.cvv)) e.cvv = "3 or 4 digits";
  }
  return e;
}

// Pretends to contact a bank. Resolves { ok, ref, last4?, msg? } after ~1.5 s.
export const processPayment = (method, f) => new Promise((resolve) => {
  setTimeout(() => {
    const ref = "SIM" + Date.now().toString(36).toUpperCase();
    if (method === "cod") return resolve({ ok: true, ref: "COD", status: "Pay on delivery" });
    if (method === "upi") return resolve(/fail/i.test(f.upi) ? { ok: false, msg: "UPI payment was declined (simulated)." } : { ok: true, ref, status: "Paid" });
    const digits = f.number.replace(/\s/g, "");
    if (digits === "4000000000000002") return resolve({ ok: false, msg: "Card was declined (simulated)." });
    resolve({ ok: true, ref, status: "Paid", last4: digits.slice(-4) });
  }, 1500);
});
export const METHOD_LABEL = { upi: "UPI", card: "Card", cod: "Cash on delivery", cash: "Cash" };
