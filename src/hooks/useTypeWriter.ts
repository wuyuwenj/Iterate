"use client";

import { useState, useEffect, useRef } from "react";

export function useTypeWriter(
  text: string,
  speed: number = 30,
  startDelay: number = 0,
  enabled: boolean = true
) {
  const [displayed, setDisplayed] = useState("");
  const [isDone, setIsDone] = useState(false);
  const indexRef = useRef(0);

  useEffect(() => {
    if (!enabled) {
      setDisplayed(text);
      setIsDone(true);
      return;
    }

    setDisplayed("");
    setIsDone(false);
    indexRef.current = 0;

    const delayTimeout = setTimeout(() => {
      const interval = setInterval(() => {
        indexRef.current++;
        setDisplayed(text.slice(0, indexRef.current));

        if (indexRef.current >= text.length) {
          clearInterval(interval);
          setIsDone(true);
        }
      }, speed + Math.random() * 20);

      return () => clearInterval(interval);
    }, startDelay);

    return () => clearTimeout(delayTimeout);
  }, [text, speed, startDelay, enabled]);

  return { displayed, isDone };
}
