import { createContext, useCallback, useContext, useMemo } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import { seedUsers } from "../data/users";

const AuthContext = createContext(null);
const newId = (p) => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const strip = ({ password, ...rest }) => rest; // never hand the password to components

// Users and the session live in LocalStorage (demo only). The session stores just the user id,
// so profile edits, points and addresses always show the latest saved data.
export function AuthProvider({ children }) {
  const [users, setUsers] = useLocalStorage("em_users", seedUsers);
  const [session, setSession] = useLocalStorage("em_session", null); // { id }

  const account = session ? users.find((u) => u.id === session.id) : null;
  const user = account ? strip(account) : null;

  const patchUser = useCallback((id, fn) => setUsers((list) => list.map((u) => (u.id === id ? { ...u, ...fn(u) } : u))), [setUsers]);

  const login = useCallback((email, password, portal) => {
    const u = users.find((x) => x.email.toLowerCase() === email.trim().toLowerCase());
    if (!u || u.password !== password) return { ok: false, msg: "Wrong email or password." };
    // Separate portals: customer credentials only work on the customer login, admin credentials only on the admin login.
    if (portal && u.role !== portal) return { ok: false, msg: "Wrong email or password." };
    if (u.blocked) return { ok: false, msg: "This account is blocked. Contact support." };
    setSession({ id: u.id });
    return { ok: true, user: strip(u) };
  }, [users, setSession]);

  const register = useCallback(({ name, email, phone, password }) => {
    if (users.some((x) => x.email.toLowerCase() === email.trim().toLowerCase())) return { ok: false, msg: "An account with this email already exists." };
    const u = { id: newId("u_"), name: name.trim(), email: email.trim(), phone: phone.trim(), password, role: "customer", addresses: [], points: 50, lifetimePoints: 50, createdAt: new Date().toISOString() };
    setUsers((list) => [...list, u]);
    setSession({ id: u.id });
    return { ok: true, user: strip(u) };
  }, [users, setUsers, setSession]);

  const value = useMemo(() => {
    const me = account?.id;
    return {
      user, users: users.map(strip), isAdmin: user?.role === "admin", isLoggedIn: Boolean(user),
      login, register, logout: () => setSession(null),
      updateProfile: (patch) => me && patchUser(me, () => patch),
      addAddress: (a) => {
        if (!me) return null;
        const entry = { ...a, id: newId("a_") };
        patchUser(me, (u) => ({ addresses: [...u.addresses, entry].map((x) => ({ ...x, isDefault: entry.isDefault || !u.addresses.length ? x.id === entry.id : x.isDefault })) }));
        return entry.id;
      },
      updateAddress: (a) => me && patchUser(me, (u) => ({ addresses: u.addresses.map((x) => (x.id === a.id ? { ...x, ...a } : a.isDefault ? { ...x, isDefault: false } : x)) })),
      removeAddress: (id) => me && patchUser(me, (u) => {
        const rest = u.addresses.filter((x) => x.id !== id);
        if (rest.length && !rest.some((x) => x.isDefault)) rest[0] = { ...rest[0], isDefault: true };
        return { addresses: rest };
      }),
      setDefaultAddress: (id) => me && patchUser(me, (u) => ({ addresses: u.addresses.map((x) => ({ ...x, isDefault: x.id === id })) })),
      // Used by orders. delta can be negative. lifetime only ever grows with earned points.
      adjustPoints: (userId, delta, earned = 0) => patchUser(userId, (u) => ({ points: Math.max(0, u.points + delta), lifetimePoints: Math.max(0, u.lifetimePoints + earned) })),
      setUsers, // admin customer management (Phase 5)
    };
  }, [account, user, users, login, register, patchUser, setSession, setUsers]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
