import { useEffect, useState } from "react";

export function useDebounce<T>(value: T, delay: number): T {
  const [state, setState] = useState<T>(value);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setState(value);
    }, delay);

    return () => clearTimeout(timeout);
  }, [value, delay]);

  return state;
}
