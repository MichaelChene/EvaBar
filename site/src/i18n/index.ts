import type { Locale, LocaleCode } from "./config";
import { de } from "./messages/de";
import { en } from "./messages/en";
import { es } from "./messages/es";
import { fr } from "./messages/fr";
import { it } from "./messages/it";
import { ja } from "./messages/ja";
import { ko } from "./messages/ko";
import { ptBr } from "./messages/pt-br";
import { zhCn } from "./messages/zh-cn";
import { zhTw } from "./messages/zh-tw";
import type { ResourceKey } from "./routes";
import type { SiteMessages } from "./types";

const messages: Record<LocaleCode, SiteMessages> = {
  en,
  "zh-cn": zhCn,
  "zh-tw": zhTw,
  ja,
  ko,
  de,
  fr,
  es,
  "pt-br": ptBr,
  it,
};

export function getMessages(locale: Locale): SiteMessages {
  return messages[locale.code] ?? en;
}

export function getResourceMeta(locale: Locale, key: ResourceKey) {
  const copy = getMessages(locale);
  return key === "features" ? copy.features : copy.articles[key];
}
