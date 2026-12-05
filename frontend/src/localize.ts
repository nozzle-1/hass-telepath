import en from "./translations/en.json";
import fr from "./translations/fr.json";

export type Language = "en" | "fr";
export function language(value?: string): Language {
  return value?.toLowerCase().split(/[-_]/)[0] === "fr" ? "fr" : "en";
}
const french: Record<string, string> = fr;
const english: Record<string, string> = en;
/** Values are interpolated as plain strings; Lit escapes them at the render boundary. */
export function translate(locale: Language, message: string, values: Record<string, string | number> = {}): string {
  const dictionary = locale === "fr" ? french : english;
  const template = Object.hasOwn(dictionary, message) ? dictionary[message] : message;
  return template.replace(/\{(\w+)\}/g, (match, name: string) => String(values[name] ?? match));
}
