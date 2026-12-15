import { cookies } from "next/headers";
import { dictionaries, type TranslationKey } from "@/i18n/dictionaries";
import { LOCALE_COOKIE } from "@/lib/i18n-constants";
import type { Locale } from "@/types";

export async function getServerLocale(): Promise<Locale> {
  const store = await cookies();
  return store.get(LOCALE_COOKIE)?.value === "ar" ? "ar" : "fr";
}

export function getTranslator(locale: Locale) {
  return (key: TranslationKey): string => dictionaries[locale][key] ?? key;
}
