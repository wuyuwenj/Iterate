"use client";

import { type ReactNode, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import { useBootSequence } from "@/hooks/useBootSequence";
import { useTerminalMode } from "@/hooks/useTerminalMode";
import { applyTheme, getStoredTheme } from "@/lib/theme";
import { BootSequence } from "@/components/boot/BootSequence";
import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScanlineOverlay } from "@/components/ui/ScanlineOverlay";
import { ClawsterProvider } from "@/components/clawster/ClawsterProvider";
import { TerminalMode } from "@/components/terminal/TerminalMode";

type Props = {
  children: ReactNode;
};

export function AppShell({ children }: Props) {
  const { isBooting, hasBooted, completeBoot } = useBootSequence();
  const { isTerminal, toggle } = useTerminalMode();

  useEffect(() => {
    applyTheme(getStoredTheme());
  }, []);

  return (
    <>
      <ScanlineOverlay />

      <AnimatePresence>
        {isBooting && <BootSequence onComplete={completeBoot} />}
      </AnimatePresence>

      {hasBooted && (
        <>
          <Navbar onTerminalToggle={toggle} />
          <main className="pt-14 bg-[#000000] text-[#00ff00]">{children}</main>
          <Footer />
          <ClawsterProvider />
          <TerminalMode isOpen={isTerminal} onClose={toggle} />
        </>
      )}
    </>
  );
}
