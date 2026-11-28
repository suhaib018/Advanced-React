export const Language = {
  EN: "en",
  AR: "ar",
} as const;

export type LanguageType = (typeof Language)[keyof typeof Language];

export const DEFAULT_LANGUAGE: LanguageType = Language.EN;

export const SUPPORTED_LANGUAGES = Object.values(Language);

export const LANGUAGE_DIRECTION: Record<LanguageType, "ltr" | "rtl"> = {
  [Language.EN]: "ltr",
  [Language.AR]: "rtl",
};
