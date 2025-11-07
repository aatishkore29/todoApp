import { useCallback, useState } from "react";

// simple localStorage hook that stores JSON and provides setter
export default function useLocalStorage(key, initialValue = null) {
  const [state, setState] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return initialValue;
      return JSON.parse(raw);
    } catch (err) {
      console.error("useLocalStorage parse error", err);
      return initialValue;
    }
  });

  const setLocal = useCallback(
    (val) => {
      try {
        const next = typeof val === "function" ? val(state) : val;
        setState(next);
        if (next === null || typeof next === "undefined")
          localStorage.removeItem(key);
        else localStorage.setItem(key, JSON.stringify(next));
      } catch (err) {
        console.error("useLocalStorage set error", err);
      }
    },
    [key, state]
  );

  return [state, setLocal];
}
