// Demo accounts. Passwords are stored in plain text in the browser's LocalStorage because this is a frontend-only demo.
// A real shop must hash passwords on a server. Never reuse a real password here.
export const seedUsers = [
  { id: "u_admin", name: "Store Admin", email: "admin@elitemart.com", phone: "9000000001", password: "Admin@123", role: "admin", addresses: [], points: 0, lifetimePoints: 0, createdAt: "2026-01-01T00:00:00.000Z" },
  { id: "u_demo", name: "Demo Customer", email: "demo@elitemart.com", phone: "9000000002", password: "Demo@123", role: "customer",
    addresses: [{ id: "a_demo1", label: "Home", name: "Demo Customer", phone: "9000000002", line1: "Flat 301, Sample Residency", area: "Madhapur", city: "Hyderabad", pin: "500081", isDefault: true }],
    points: 120, lifetimePoints: 120, createdAt: "2026-01-02T00:00:00.000Z" },
];
