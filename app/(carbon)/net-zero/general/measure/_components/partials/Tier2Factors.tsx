import { Spinner } from "@/components/ui/spinner";
import { Tier2FactorProps } from "@/lib/types/measure.types";
import { formatNumber } from "@/lib/utils/formatNumber";
import { BreakdownCountriesIcon } from "@/public/assets/ImageSVG";
import Link from "next/link";
import { FaRegEye } from "react-icons/fa";

export default function Tier2Factor({
  Tier2FactorData,
  loading,
  totalEmissionsValue,
}: Tier2FactorProps) {
  return (
    <>
      {loading ? (
        <Spinner />
      ) : (
        <div>
          <div className="flex justify-between items-center">
            <h1 className="font-medium text-3xl font-inter">Tier2Factor</h1>
            <p className="p-2 bg-white rounded-lg font-medium text-base dark:bg-[var(--bg-elevated)] dark:text-[var(--text-primary)]">
              Total Emission:{" "}
              <span className="text-primary font-bold">
                {formatNumber(totalEmissionsValue)}
              </span>
              <small>(T CO₂e)</small>
            </p>
          </div>
          {Array.isArray(Tier2FactorData) &&
            Tier2FactorData.map((item, index) => (
              <div
                key={index}
                className="p-3 bg-white dark:bg-[var(--bg-elevated)] dark:text-[var(--text-primary)] rounded-lg shadow-md mt-3 flex flex-col md:flex-row justify-between items-center gap-5"
              >
                <div className="flex items-center gap-3">
                  <p className="p-3 bg-[var(--bg-brand-light)] rounded-lg">
                    <BreakdownCountriesIcon color={"var(--primary)"} />
                  </p>
                  <div className="">
                    <p className="text-base font-medium">
                      {item?.name || item?.factor_name || `Factor ${index + 1}`}
                    </p>
                    <p className="text-sm font-normal">
                      {formatNumber(item?.total_emission ?? 0)}
                    </p>
                  </div>
                </div>
                <Link
                  className="bg-[var(--bg-brand-light)] text-primary hover:bg-[var(--bg-brand-light)] hover:text-primary flex items-center
                        rounded-3xl border-2 border-primary px-12 py-2"
                  href={`/net-zero/measure/details?type=tier2&value=${item.id}`}
                >
                  <FaRegEye className="me-1" />
                  View Details
                </Link>
              </div>
            ))}
        </div>
      )}
    </>
  );
}