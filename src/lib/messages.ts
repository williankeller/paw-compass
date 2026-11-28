// Interface text (buttons, headings, labels) per locale, from content/ui/.
// Content entries (foods, plants, ...) are translated separately, next to
// their en.json files.

import en from "../../content/ui/en.json";
import ptBR from "../../content/ui/pt-BR.json";
import type { Locale } from "./i18n";

export type Messages = typeof en;

const MESSAGES: Record<Locale, Messages> = { en, "pt-BR": ptBR };

export function getMessages(locale: Locale): Messages {
  return MESSAGES[locale];
}

/** Namespaces that client components need. Only these are sent to the browser. */
export const CLIENT_NAMESPACES = [
  "nav",
  "common",
  "finder",
  "checklist",
  "chocolate",
  "petAge",
  "portions",
  "vaccines",
  "myPets",
  "notFound",
  "switcher",
] as const satisfies readonly (keyof Messages)[];

export type ClientMessages = Pick<Messages, (typeof CLIENT_NAMESPACES)[number]>;

export function clientMessages(messages: Messages): ClientMessages {
  return Object.fromEntries(CLIENT_NAMESPACES.map((ns) => [ns, messages[ns]])) as ClientMessages;
}
