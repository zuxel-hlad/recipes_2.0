import { useTranslations } from "next-intl";

export default function HomeInfo(): React.ReactNode {
  const t = useTranslations();
  return (
    <div className="pt-10 pb-12 text-center sm:pt-16 sm:pb-14">
      <h1 className="mx-auto mb-5 max-w-4xl text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">
        {t.rich("home.title", {
          accent: (chunks) => <span className="text-orange-600 dark:text-orange-400">{chunks}</span>,
        })}
      </h1>
      <p className="mx-auto max-w-2xl text-lg text-pretty text-muted-foreground sm:text-xl">{t("home.description")}</p>
    </div>
  );
}
