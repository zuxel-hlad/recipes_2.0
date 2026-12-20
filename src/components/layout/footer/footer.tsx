import { Logo } from "@/components/layout/logo/logo";
import { useTranslations } from "next-intl";

export default function Footer(): React.ReactNode {
  const t = useTranslations();
  return (
    <footer className="mt-12 border-t bg-muted/40">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-3 py-8 sm:flex-row">
        <Logo />
        <div className="flex flex-col items-center gap-1 text-sm text-muted-foreground sm:items-end">
          <span>{t("footer.developedBy")}</span>
          <span>
            {t("footer.allRightsReserved")}&nbsp;{new Date().getFullYear()}
          </span>
        </div>
      </div>
    </footer>
  );
}
