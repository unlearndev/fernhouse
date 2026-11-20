import { useEffect, useState } from "react";

/** Loads data for a page. Returns undefined until it arrives. */
export function useData<T>(load: () => Promise<T>, deps: unknown[]): T | undefined {
  const [data, setData] = useState<T>();
  useEffect(() => {
    let cancelled = false;
    load().then((result) => {
      if (!cancelled) setData(result);
    });
    return () => {
      cancelled = true;
    };
  }, deps);
  return data;
}
