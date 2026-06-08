/**
 * Detects the browser's PRIMARY language only.
 * (Using the first preference avoids picking Spanish just because the user
 * happens to have it somewhere in their language list.)
 */
export type Lang = "es" | "en";

export function detectLang(): Lang {
  const primary = (navigator.language || "en").toLowerCase();
  return primary.startsWith("es") ? "es" : "en";
}
