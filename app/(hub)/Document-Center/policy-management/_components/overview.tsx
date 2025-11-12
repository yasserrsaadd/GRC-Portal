import { Spinner } from "@/components/ui/spinner";
import { OverviewProps } from "@/lib/types";

export default function Overview({ policyDetails, loading }: OverviewProps) {
  const policies = policyDetails?.related_policies || [];
  const stats = [
    {
      title: "Current Version",
      value: policyDetails?.last_release?.version || "N/A",
      color: "green",
      textColor: "#08B12D",
      note: policyDetails?.type || "Policy Document",
    },
    {
      title: "Reading Time",
      value: policyDetails?.last_release?.reading_time
        ? `${Math.ceil(policyDetails.last_release.reading_time / 60)} min`
        : "N/A",
      color: "blue",
      textColor: "#007AFF",
      note: policyDetails?.last_release?.size
        ? `${(policyDetails.last_release.size / 1024).toFixed(1)} KB`
        : "N/A",
    },
    {
      title: "Next Review",
      value: policyDetails?.next_review_at
        ? new Date(policyDetails.next_review_at).toLocaleDateString()
        : "Not scheduled",
      color: "purple",
      textColor: "#AF52DE",
      note: policyDetails?.next_review_at
        ? `Due ${Math.ceil(
            (new Date(policyDetails.next_review_at).getTime() - Date.now()) /
              (1000 * 60 * 60 * 24)
          )} days`
        : "No review scheduled",
    },
    {
      title: "Status",
      value: policyDetails?.last_release?.status || "Unknown",
      color: "orange",
      textColor: "#B57422",
      note: policyDetails?.confidentiality || "N/A",
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center">
        <Spinner className="size-8" />
      </div>
    );
  }

  return (
    <div className="mx-auto p-4 overflow-hidden overflow-y-auto bg-background rounded-xl shadow">
      {/* Statistic Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, index) => (
          <div
            key={index}
            className={`p-4 rounded-lg border border-border-main ${
              stat.color === "blue"
                ? "bg-[#07838F0D] dark:bg-[#00474F14]"
                : stat.color === "green"
                ? "bg-[#E6F7EA] dark:bg-[#0A3D0B14]"
                : stat.color === "purple"
                ? "bg-[#6750A414] dark:bg-[#EADDFF0D]"
                : "bg-[#FFF8E7] dark:bg-[#B574220D]"
            }`}
          >
            <div className="flex justify-between items-end">
              <div>
                <p
                  className="font-bold text-3xl"
                  style={{ color: stat.textColor }}
                >
                  {stat.value}
                </p>
                <p className="text-accent-foreground">{stat.title}</p>
              </div>
            </div>
            {stat.note && (
              <p className="text-sm mt-1" style={{ color: stat.textColor }}>
                {stat.note}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Policy Description */}
      <div className="mb-8">
        <h2 className="text-xl font-bold mb-2">Policy Description</h2>
        <div className="bg-[#07838F1A] p-8 rounded-lg">
          <p className="text-[#272727] dark:text-white">
            {policyDetails?.description ||
              "No description available for this policy."}
          </p>
        </div>
      </div>

      {/* Related Policies */}
      <div>
        <h2 className="text-xl font-bold mb-4">Related Policies</h2>
        <div className="flex flex-col">
          {policies.map((policy) => (
            <div
              key={policy.id}
              className="flex justify-between items-center mb-4 bg-background p-4 rounded-lg border border-border-main"
            >
              <h3 className="font-medium">{policy.title}</h3>
              <span className="px-2 py-1 rounded-full text-xs font-medium bg-[#007AFF26] text-[#007AFF]">
                {policy.version}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
