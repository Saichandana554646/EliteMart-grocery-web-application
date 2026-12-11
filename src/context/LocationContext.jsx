import { createContext, useCallback, useContext, useMemo, useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import { isServiceable } from "../utils/delivery";

const LocationContext = createContext(null);

// Sample demo data (Hyderabad). We never guess the customer's real address.
const SAMPLE = { id: "sample", label: "Sample address", city: "Hyderabad", area: "Madhapur", pin: "500081", address: "Demo Street, Madhapur" };

export function LocationProvider({ children }) {
  const [current, setCurrent] = useLocalStorage("em_location", SAMPLE);
  const [saved, setSaved] = useLocalStorage("em_addresses", [SAMPLE]);
  const [modalOpen, setModalOpen] = useState(false);

  const saveAddress = useCallback((addr) => {
    const entry = { ...addr, id: addr.id || `addr_${Date.now()}` };
    setSaved((list) => [...list.filter((a) => a.id !== entry.id), entry]);
    setCurrent(entry);
    return entry;
  }, [setSaved, setCurrent]);

  const removeAddress = useCallback((id) => setSaved((list) => list.filter((a) => a.id !== id)), [setSaved]);

  const value = useMemo(() => ({
    current, saved, setCurrent, saveAddress, removeAddress,
    serviceable: isServiceable(current?.city, current?.pin),
    modalOpen, openModal: () => setModalOpen(true), closeModal: () => setModalOpen(false),
  }), [current, saved, setCurrent, saveAddress, removeAddress, modalOpen]);

  return <LocationContext.Provider value={value}>{children}</LocationContext.Provider>;
}

export const useLocation2 = () => useContext(LocationContext);
