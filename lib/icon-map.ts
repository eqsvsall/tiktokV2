import * as icons from "lucide-react";
import type { LucideIcon } from "lucide-react";

function toPascal(kebab: string): string {
  return kebab
    .split("-")
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join("");
}

const iconMap = icons as unknown as Record<string, LucideIcon>;

export function getIcon(name: string): LucideIcon {
  const key = toPascal(name);
  return iconMap[key] ?? icons.Wrench;
}
