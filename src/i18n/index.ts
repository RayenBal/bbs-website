import { en } from "./en";
import { it } from "./it";
import type { Locale } from "./config";

export const dictionaries = { en, it };

export function getDictionary(locale: Locale) {
  return dictionaries[locale];
}

export * from "./config";
