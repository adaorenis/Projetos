"use client";

import { useEffect, useState } from "react";

export function useDocumentVisibility() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const onChange = () => setIsVisible(document.visibilityState === "visible");
    onChange();
    document.addEventListener("visibilitychange", onChange);

    return () => document.removeEventListener("visibilitychange", onChange);
  }, []);

  return isVisible;
}
