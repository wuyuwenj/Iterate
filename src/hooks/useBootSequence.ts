"use client";

import { useState, useEffect, useCallback } from "react";

export function useBootSequence() {
  const [isBooting, setIsBooting] = useState(false);
  const [hasBooted, setHasBooted] = useState(true);

  useEffect(() => {
    const booted = sessionStorage.getItem("lobster-booted");
    if (!booted) {
      setIsBooting(true);
      setHasBooted(false);
    }
  }, []);

  const completeBoot = useCallback(() => {
    sessionStorage.setItem("lobster-booted", "true");
    setIsBooting(false);
    setHasBooted(true);
  }, []);

  return { isBooting, hasBooted, completeBoot };
}
