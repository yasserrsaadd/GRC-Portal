import { Spinner } from "@/components/ui/spinner";
import { CountriesProps } from "@/lib/types/measure.types";
import { formatNumber } from "@/lib/utils/formatNumber";
import { BreakdownCountriesIcon } from "@/public/assets/ImageSVG";
import Link from "next/link";
import { FaRegEye } from "react-icons/fa";


export default function Countries({ CountriesData, loading, totalEmissionsValue }: CountriesProps) {
  console.log(CountriesData);

  return (
    <>
      {loading ? (
        <Spinner />
      ) : (
        <div>
          <div className="flex justify-between items-center">
            <h1 className="font-medium text-3xl font-inter">Countries</h1>
            <p className="p-2 bg-white rounded-lg font-medium text-base dark:bg-[var(--bg-elevated)] dark:text-[var(--text-primary)]">
              Total Emission:{" "}
              <span className="text-primary font-bold">
                {formatNumber(totalEmissionsValue)}
              </span>
              <small>(T CO₂e)</small>
            </p>
          </div>
          {Array.isArray(CountriesData) &&
            CountriesData.map((country, index) => (
              <div
                key={index}
                className="p-3 bg-white dark:bg-[var(--bg-elevated)] dark:text-[var(--text-primary)] rounded-lg shadow-md mt-3 flex flex-col md:flex-row justify-between items-center gap-5"
              >
                <div className="flex items-center gap-3">
                  <p className="p-3 bg-[var(--bg-brand-light)] rounded-lg">
                    <BreakdownCountriesIcon color={"var(--primary)"} />
                  </p>
                  <div className="">
                    <p className="text-base font-medium">{country?.name || country?.country || `Country ${index + 1}`}</p>
                    <p className="text-sm font-normal">
                      {formatNumber(country?.total_emission)}
                    </p>
                  </div>
                </div>
                <Link
                  className="bg-[var(--bg-brand-light)] text-primary hover:bg-[var(--bg-brand-light)] hover:text-primary flex items-center
                        rounded-3xl border-2 border-primary px-12 py-2"
                  href={`/net-zero/general/details?type=country&value=${country.country}&total_emission=${totalEmissionsValue}`}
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
