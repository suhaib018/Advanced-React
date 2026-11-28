import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import {
  DEFAULT_LANGUAGE,
  LANGUAGE_DIRECTION,
  Language,
  SUPPORTED_LANGUAGES,
  type LanguageType,
} from "./languages";

interface useLanguageReturn {
  language: LanguageType;
  languages: readonly LanguageType[];
  changeLanguage: (language: LanguageType) => void;
  toggleLanguage: () => void;
}

export const useLanguage = (): useLanguageReturn => {
  const { i18n } = useTranslation();

  const language = (i18n.resolvedLanguage as LanguageType) ?? DEFAULT_LANGUAGE;

  // Keep <html lang> and <html dir> in sync with the active language.
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = LANGUAGE_DIRECTION[language] ?? "ltr";
  }, [language]);

  const changeLanguage = (newLanguage: LanguageType) => {
    void i18n.changeLanguage(newLanguage);
  };

  const toggleLanguage = () => {
    changeLanguage(language === Language.EN ? Language.AR : Language.EN);
  };

  return {
    language,
    languages: SUPPORTED_LANGUAGES,
    changeLanguage,
    toggleLanguage,
  };
};
