/** Joins class names, skipping empty ones. (No merging: pass overrides the base classes don't already set.) */
export function cn(...parts: (string | false | null | undefined)[]): string {
  return parts.filter(Boolean).join(" ");
}
