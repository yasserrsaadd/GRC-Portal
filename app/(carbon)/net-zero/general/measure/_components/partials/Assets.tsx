import { Spinner } from "@/components/ui/spinner";
import { AssetsProps } from "@/lib/types/measure.types";
import { formatNumber } from "@/lib/utils/formatNumber";
import { BreakdownAssetIcon } from "@/public/assets/ImageSVG";
import Link from "next/link";
import { FaRegEye } from "react-icons/fa";


export default function Assets({ AssetData, loading, totalEmissionsValue = 0 }: AssetsProps) {

  return (
    <>
      {loading ? (
        <Spinner />
      ) : (
        <div>
          <div className="flex justify-between items-center dark:bg-[var(--bg-elevated)] dark:text-[var(--text-primary)]">
            <h1 className="font-medium text-3xl font-inter Example-from-Assets-view">
              Assets
            </h1>
            <p className="p-2 bg-white rounded-lg font-medium text-base dark:bg-[var(--bg-elevated)] dark:text-[var(--text-primary)]">
              Total Emission: {" "}
              <span className="text-primary font-bold dark:text-[var(--text-primary)]">
                {formatNumber((totalEmissionsValue || 0) / 1000)}
              </span>
              <small>(T CO₂e)</small>
            </p>
          </div>
          {Array.isArray(AssetData) &&
            AssetData.map((asset, index) => (
              <div
                key={index}
                className="p-3 bg-white dark:bg-[var(--bg-elevated)] dark:text-[var(--text-primary)] rounded-lg shadow-md mt-3 flex flex-col md:flex-row justify-between items-center gap-5"
              >
                <div className="flex items-center gap-3 dark:bg-[var(--bg-elevated)] dark:text-[var(--text-primary)]">
                  <p className="p-3 bg-[var(--bg-brand-light)] rounded-lg dark:bg-[var(--bg-elevated)] dark:text-[var(--text-primary)]">
                    <BreakdownAssetIcon color={"var(--primary)"} />
                  </p>
                  <div className="dark:bg-[var(--bg-elevated)] dark:text-[var(--text-primary)]">
                    <p className="text-base font-medium dark:text-[var(--text-primary)]">{asset?.name || asset?.asset_name || `Asset ${index + 1}`}</p>
                    <p className="text-sm font-normal dark:text-[var(--text-primary)]">
                      {formatNumber(asset?.total_emission)}
                    </p>
                  </div>
                </div>
                <Link
                  className="bg-[var(--bg-brand-light)] dark:bg-[var(--bg-elevated)] dark:text-[var(--text-primary)] text-primary Example-from-Assets-view-Button hover:bg-[var(--bg-brand-light)] hover:text-primary flex items-center
                  rounded-3xl border-2 border-primary px-12 py-2"
                  href={`/net-zero/general/details?type=asset_id&value=${asset.asset_id}&total_emission=${totalEmissionsValue}`}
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
