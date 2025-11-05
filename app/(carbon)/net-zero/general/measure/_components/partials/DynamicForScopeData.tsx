import { DynamicForScopeDataProps } from "@/lib/types/measure.types";
import { formatNumber } from "@/lib/utils/formatNumber";
import { BreakdownScopesIcon } from "@/public/assets/ImageSVG";
import Link from "next/link";
import { FaRegEye } from "react-icons/fa";


export default function DynamicForScopeData({
  data: ScopesData,
  totalEmissionsValue = 0,
}: DynamicForScopeDataProps) {
  return (
    <>
      {Array.isArray(ScopesData) &&
        ScopesData.map((item, index) => (
          <div
            key={index}
            className="p-3 bg-white dark:bg-[var(--bg-elevated)] dark:text-[var(--text-primary)] rounded-lg shadow-md mt-3 flex flex-col md:flex-row justify-between items-center gap-5"
          >
            <div className="flex items-center gap-3">
              <p className="p-3 bg-[var(--bg-brand-light)] rounded-lg">
                <BreakdownScopesIcon color={"var(--primary)"} />
              </p>
              <div className="">
                <p className="text-base font-medium">
                  {item?.emissions_source}
                </p>
                <p className="text-sm font-normal">
                  {formatNumber(totalEmissionsValue)}
                </p>
              </div>
            </div>
            <Link
              className="bg-[var(--bg-brand-light)] text-primary hover:bg-[var(--bg-brand-light)] hover:text-primary flex items-center
                          rounded-3xl border-2 border-primary px-12 py-2"
              href={`/net-zero/general/details?type=emission_source_id&value=${item.id}&total_emission=${totalEmissionsValue}`}
            >
              <FaRegEye className="me-1" />
              View Details
            </Link>
          </div>
        ))}
    </>
  );
}
