import { useEffect, useState } from "react";
import { readStore, writeStore } from "../utils/storage";

// Works like useState, but the value is saved in the browser and survives refresh.
export default function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => readStore(key, initial));
  useEffect(() => {
    writeStore(key, value);
  }, [key, value]);
  return [value, setValue];
}
