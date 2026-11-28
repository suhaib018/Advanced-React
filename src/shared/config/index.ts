import {AppRoutes, routePaths} from "./router/routePaths";

import  {Theme ,ThemeContext ,type ThemeType,LOCAL_STORAGE_THEME_KEY } from "./theme/ThemeContext";
import  { useTheme } from "./theme/useTheme";
import i18n from "./i18n/i18n";
import { Language, type LanguageType } from "./i18n/languages";
import { useLanguage } from "./i18n/useLanguage";


export {routePaths ,AppRoutes, Theme, LOCAL_STORAGE_THEME_KEY ,ThemeContext, type ThemeType, useTheme, i18n, Language, type LanguageType, useLanguage};
