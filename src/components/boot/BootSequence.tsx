"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const BOOT_LINES = [
  { text: "> BIOS v1.0 — LOBSTER OS", delay: 0 },
  { text: "> checking hardware... OK", delay: 300 },
  { text: "> loading personality... [snarky mode enabled]", delay: 600 },
  { text: "> mounting projects... 9 found", delay: 900 },
  { text: "> initializing clawster...", delay: 1200 },
];

const ASCII_LOGO = `
  ██╗      ██████╗ ██████╗ ███████╗████████╗███████╗██████╗
  ██║     ██╔═══██╗██╔══██╗██╔════╝╚══██╔══╝██╔════╝██╔══██╗
  ██║     ██║   ██║██████╔╝███████╗   ██║   █████╗  ██████╔╝
  ██║     ██║   ██║██╔══██╗╚════██║   ██║   ██╔══╝  ██╔══██╗
  ███████╗╚██████╔╝██████╔╝███████║   ██║   ███████╗██║  ██║
  ╚══════╝ ╚═════╝ ╚═════╝ ╚══════╝   ╚═╝   ╚══════╝╚═╝  ╚═╝`;

type Props = {
  onComplete: () => void;
};

export function BootSequence({ onComplete }: Props) {
  const [visibleLines, setVisibleLines] = useState<number[]>([]);
  const [showLogo, setShowLogo] = useState(false);
  const [showPrompt, setShowPrompt] = useState(false);

  const skip = useCallback(() => {
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    const timeouts: NodeJS.Timeout[] = [];

    for (const [i, line] of BOOT_LINES.entries()) {
      timeouts.push(
        setTimeout(() => {
          setVisibleLines((prev) => [...prev, i]);
        }, line.delay)
      );
    }

    timeouts.push(
      setTimeout(() => setShowLogo(true), 1600),
      setTimeout(() => setShowPrompt(true), 2200)
    );

    const handleKey = () => skip();
    window.addEventListener("keydown", handleKey);
    window.addEventListener("click", handleKey);

    return () => {
      timeouts.forEach(clearTimeout);
      window.removeEventListener("keydown", handleKey);
      window.removeEventListener("click", handleKey);
    };
  }, [skip]);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 bg-bg-primary flex items-center justify-center"
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-3xl w-full px-6 font-mono text-sm">
          {BOOT_LINES.map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={visibleLines.includes(i) ? { opacity: 1 } : {}}
              className="text-text-primary mb-1"
            >
              {line.text}
            </motion.div>
          ))}

          {showLogo && (
            <motion.pre
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-text-primary text-xs mt-4 leading-tight hidden sm:block"
            >
              {ASCII_LOGO}
            </motion.pre>
          )}

          {showLogo && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-accent text-center mt-4 text-lg font-bold sm:hidden"
            >
              LOBSTER TERMINAL
            </motion.div>
          )}

          {showPrompt && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-6 space-y-2"
            >
              <p className="text-text-primary">
                {">"} welcome to james wu&apos;s portfolio
              </p>
              <p className="text-text-muted">
                {">"} type &apos;help&apos; or just scroll like a normal person
              </p>
              <button
                onClick={onComplete}
                className="mt-4 text-accent hover:text-accent-hover transition-colors cursor-pointer"
              >
                [Press any key to continue]
                <span className="cursor-blink" />
              </button>
            </motion.div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
