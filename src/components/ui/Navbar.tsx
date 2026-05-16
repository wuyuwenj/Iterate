"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/", label: "home" },
  { href: "/about", label: "about" },
  { href: "/projects", label: "projects" },
  { href: "/hackathons", label: "hackathons" },
  { href: "/contact", label: "contact" },
];

type Props = { onTerminalToggle: () => void };

export function Navbar({ onTerminalToggle }: Props) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="border-b border-[#1e293b] bg-[#0a0e17]/90 backdrop-blur-sm sticky top-0 z-40">
      <div className="flex justify-between items-center px-6 py-4 max-w-7xl mx-auto">
        <Link href="/" className="text-[#4ade80] font-bold text-lg hover:text-[#e2e8f0] transition-colors duration-200">
          root@james.wu:~#
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex gap-6 items-center">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`transition-colors duration-200 ${
                pathname === link.href
                  ? "text-[#f97316] border-b border-[#f97316]"
                  : "text-[#64748b] hover:text-[#4ade80]"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <button
            onClick={onTerminalToggle}
            title="Toggle terminal mode (` key)"
            className="text-[#4ade80] border border-[#1e293b] px-3 py-1 hover:border-[#4ade80] hover:bg-[#1a2332] hover:shadow-[0_0_10px_rgba(74,222,128,0.3)] transition-all duration-200"
          >
            {">_"}
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-[#4ade80]"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? "[X]" : "[=]"}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#1e293b] bg-[#111827] flex flex-col p-4 gap-4">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-[#e2e8f0] hover:text-[#4ade80] transition-colors"
            >
              <span className="text-[#4ade80]">{"> "}</span>{link.label}
            </Link>
          ))}
          <button
            onClick={() => { setMobileOpen(false); onTerminalToggle(); }}
            className="text-left text-[#f97316] hover:text-[#e2e8f0]"
          >
            <span className="text-[#4ade80]">{"> "}</span>terminal mode
          </button>
        </div>
      )}
    </nav>
  );
}
