import { createContext, useContext } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [ids, setIds] = useLocalStorage("em_wishlist", []);
  const api = {
    ids,
    has: (id) => ids.includes(id),
    toggle: (id) => setIds((l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id])),
    remove: (id) => setIds((l) => l.filter((x) => x !== id)),
  };
  return <WishlistContext.Provider value={api}>{children}</WishlistContext.Provider>;
}
export const useWishlist = () => useContext(WishlistContext);
