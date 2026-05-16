"use client";

import { useState, useEffect, useCallback } from "react";

export function useTerminalMode() {
  const [isTerminal, setIsTerminal] = useState(false);

  const toggle = useCallback(() => setIsTerminal((prev) => !prev), []);

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "`" && !e.ctrlKey && !e.metaKey) {
        const target = e.target as HTMLElement;
        if (target.tagName === "INPUT" || target.tagName === "TEXTAREA") return;
        e.preventDefault();
        toggle();
      }
    }

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [toggle]);

  return { isTerminal, toggle, setIsTerminal };
}
