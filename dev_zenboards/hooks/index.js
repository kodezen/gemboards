import { useRef, useCallback, useEffect } from "react";

export const useClickOutside = (ref, handler) => {
  useEffect(() => {
    const listener = (event) => {
      if (!ref.current || ref.current.contains(event.target)) return;
      handler(event);
    };
    document.addEventListener("mousedown", listener);
    return () => {
      document.removeEventListener("mousedown", listener);
    };
  }, []);
};


/**
 * Custom debounce hook
 * @param {Function} func - The function to debounce
 * @param {number} delay - Delay in milliseconds
 * @returns {Function} - Debounced function
 */
export const useDebounce = (callback, delay) => {
  const [args, setArgs] = useState(null);

  useEffect(() => {
    if (args === null) return;

    const handler = setTimeout(() => {
      callback(...args);
    }, delay);

    return () => clearTimeout(handler);
  }, [args, callback, delay]);

  const debouncedCallback = useCallback((...newArgs) => {
    setArgs(newArgs);
  }, []);

  return debouncedCallback;
};
