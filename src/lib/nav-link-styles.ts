import { cn } from "@/lib/utils";

export type NavTheme = "light" | "dark";

const base =
  "group relative whitespace-nowrap text-xs font-medium uppercase tracking-[0.16em] transition sm:text-sm sm:tracking-[0.18em] md:text-[15px]";

export function navTriggerClass(theme: NavTheme, active?: boolean) {
  return cn(
    base,
    theme === "light"
      ? "text-foreground/90 hover:text-foreground"
      : "text-white/90 hover:text-white",
    active && (theme === "light" ? "text-foreground" : "text-white"),
  );
}

export function navActiveDotClass(theme: NavTheme) {
  return theme === "light" ? "bg-foreground" : "bg-white";
}
