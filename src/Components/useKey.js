import { useEffect } from "react";

export function useKey(action, key, isHoldkey = false) {
  useEffect(() => {
    const callback = e => {
      if (isHoldkey) {
        if (e.ctrlKey && e.key === key) {
          e.preventDefault();

          // Your action here
          action();
        }
      }
      if (!isHoldkey) {
        if (e.code.toLowerCase() === key.toLowerCase()) {
          action();
        }
      }
    };
    document.addEventListener("keydown", callback);
    return () => {
      document.removeEventListener("keydown", callback);
    };
  }, [action, key, isHoldkey]);
}
