import { useTranslation } from "react-i18next";
import { useTheme } from "@/shared/config/theme/useTheme";
import { useLanguage } from "@/shared/config/i18n/useLanguage";
import styles from "./HomePage.module.scss";

const HomePage = () => {
  const { toggleTheme } = useTheme();
  const { t } = useTranslation();
  const { toggleLanguage } = useLanguage();

  return (
    <>
      <h1 className={styles.title}>{t("home.title")}</h1>
      <button onClick={toggleTheme}>{t("home.toggleTheme")}</button>
      <button onClick={toggleLanguage}>{t("home.changeLanguage")}</button>
    </>
  );
};

export default HomePage;
