
import { useTranslation } from 'react-i18next';

interface TransportModeInfo {
  name: string;
  emissionFactor: number;
  emissionUnit: string;
  typicalLoadMin: number;
  typicalLoadMax: number;
  loadUnit: string;
}

interface DistanceBasedMethodProps {
  transportMode?: TransportModeInfo;
}

const defaultTransportMode: TransportModeInfo = {
  name: "Heavy-duty Truck",
  emissionFactor: 0.132,
  emissionUnit: "kgCO₂e/tonne-km",
  typicalLoadMin: 20,
  typicalLoadMax: 25,
  loadUnit: "tonnes"
};

const DistanceBasedMethod: React.FC<DistanceBasedMethodProps> = ({ 
  transportMode = defaultTransportMode
}) => {
  const { t } = useTranslation();


  return (
    <>

    <div className="bg-white dark:bg-[var(--bg-elevated)] border-2 h-full border-[var(--border-subtle)] dark:border-gray-700 rounded-lg p-4 mt-8 mb-2">
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 h-full">
          <div className="font-semibold text-gray-700 dark:text-white mb-2">
            {t("Transport Mode Info")}
          </div>
          <div className="bg-[var(--bg-inset)] dark:bg-[var(--bg-inset)] rounded p-3 h-[100px]">
            <div className="font-bold text-gray-800 dark:text-white mb-1">{t("Heavy-duty Truck")}</div>
            <div className="text-sm text-gray-600 dark:text-gray-300">
              {t("Emission Factor")}: 0.132 kgCO₂e/tonne-km
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-300">
              {t("Typical Load")}: 20-25 {t("tonnes")}
            </div>
          </div>
        </div>
        <div className="flex-1 h-full">
          <div className="font-semibold text-gray-700 dark:text-white mb-2">
            {t("Distance-Based Method Tips")}
          </div>
          <div className="bg-[var(--bg-inset)] dark:bg-[var(--bg-inset)] h-[100px] rounded p-3 text-sm text-gray-700 dark:text-gray-300 space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary"></div>
              <span>{t("Use actual route distances when available")}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary"></div>
              <span>{t("Consider vehicle load capacity utilization")}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  )
}

export default DistanceBasedMethod
