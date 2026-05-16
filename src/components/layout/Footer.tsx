"use client";

export function Footer() {
  return (
    <footer className="border-t border-border py-6 px-4 text-center text-text-muted text-xs">
      <p>
        {">"} built by{" "}
        <span className="text-accent">james wu</span> | powered by lobster
        energy
      </p>
      <p className="mt-1">
        {">"} press{" "}
        <kbd className="bg-bg-card border border-border rounded px-1 text-text-primary">
          `
        </kbd>{" "}
        for terminal mode
      </p>
    </footer>
  );
}
