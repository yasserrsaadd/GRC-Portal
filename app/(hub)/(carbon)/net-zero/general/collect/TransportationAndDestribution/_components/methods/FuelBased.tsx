import { ArrowRightIcon } from "@/public/assets/icons";
import { useTranslation } from "react-i18next";

const FuelBasedMethod = () => {
  const { t } = useTranslation();
  
  return (
    <>

      <div className="bg-white dark:bg-[var(--bg-elevated)] border-2 border-[var(--border-subtle)] dark:border-gray-700 rounded-lg p-4 mt-8 mb-2">
        <div className="font-semibold text-gray-700 dark:text-white mb-2">
          {t("Downstream Calculation Tips")}
        </div>
        <div className="text-sm text-gray-600 dark:text-gray-300 space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary"></div>
            <span>{t("Covers transport to end customers only")}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary"></div>
            <span>{t("Exclude Company-owned vehicles (Scope 1)")}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary"></div>
            <span>{t("Focus on largest distribution channels first")}</span>
          </div>
        </div>
        <div className="mt-2 bg-[var(--bg-brand-light)] dark:bg-[var(--bg-brand-light)] w-fit p-1 rounded-lg">
          <button
            type="button"
            onClick={() => {/* TODO: Add action to open guide modal/navigation */}}
            className="text-primary dark:text-[var(--brand-400)] text-sm hover:underline flex items-center gap-1"
            aria-label={t("View detailed fuel-based method guide")}
          >
            {t("Need help?")}{" "}
            <span className="underline-none">{t("View detailed guide")}</span>{" "}
            <ArrowRightIcon aria-hidden="true" />
          </button>
        </div>
      </div>
    </>
  );
};

export default FuelBasedMethod;
