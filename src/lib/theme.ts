export const themes = {
  green: { primary: "#4ade80", name: "Phosphor Green" },
  amber: { primary: "#fbbf24", name: "Amber" },
  blue: { primary: "#38bdf8", name: "Ice Blue" },
  pink: { primary: "#f472b6", name: "Hot Pink" },
} as const;

export type ThemeName = keyof typeof themes;

export function getStoredTheme(): ThemeName {
  if (typeof window === "undefined") return "green";
  return (localStorage.getItem("terminal-theme") as ThemeName) || "green";
}

export function setStoredTheme(theme: ThemeName) {
  localStorage.setItem("terminal-theme", theme);
  document.documentElement.style.setProperty(
    "--text-primary",
    themes[theme].primary
  );
}

export function applyTheme(theme: ThemeName) {
  document.documentElement.style.setProperty(
    "--text-primary",
    themes[theme].primary
  );
}
