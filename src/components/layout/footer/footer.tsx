import { useTranslations } from "next-intl";

export default function Footer(): React.ReactNode {
  const t = useTranslations();
  return (
    <footer className="bg-accent-foreground text-accent dark:bg-card dark:text-card-foreground">
      <div className="container mx-auto flex flex-col items-center px-3 py-1.5">
        <span className="text-base">{t("footer.developedBy")}</span>
        <span className="text-base">
          {t("footer.allRightsReserved")}&nbsp;{new Date().getFullYear()}
        </span>
      </div>
    </footer>
  );
}
