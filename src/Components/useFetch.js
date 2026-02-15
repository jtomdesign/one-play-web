import { useEffect, useState } from "react";

export function useFetch(initialState, url, setError) {
  const [isLoading, setIsLoading] = useState(false);
  const [value, setValue] = useState(initialState);
  useEffect(() => {
    const controller = new AbortController();
    (async () => {
      try {
        setIsLoading(true);
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) throw new Error("Network response was not ok");

        const data = await res.json();
        setValue(data.results);
        return () => {
          controller.abort();
        };
      } catch (error) {
        if (error.message !== "AbortError") {
          setError(error.message);
        }
      } finally {
        setIsLoading(false);
      }
    })();
  }, [setError, url]);

  return { isLoading, value, setValue };
}
