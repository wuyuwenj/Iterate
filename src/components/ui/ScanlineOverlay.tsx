"use client";

export function ScanlineOverlay() {
  return (
    <div className="scanlines pointer-events-none fixed inset-0 z-50 overflow-hidden mix-blend-overlay" aria-hidden="true">
      {/* Faint vignette effect */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_50%,rgba(10,14,23,0.4)_100%)]"></div>
    </div>
  );
}
