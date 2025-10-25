interface StatCardProps {
  value: number;
  label: string;
  variant: "critical" | "warning" | "scheduled" | "total";
}

export function AuditUniverseStats({ data }: { data: any[] }) {
  // Calculate statistics
  const totalEntities = data.length;
  const criticalRiskEntities = data.filter(item => item.riskLevel === "CRITICAL").length;
  const overdueAudits = data.filter(item => item.coverageStatus === "overdue").length;
  const scheduledThisYear = data.filter(item => item.coverageStatus === "scheduled").length;

  const StatCard = ({ value, label, variant }: StatCardProps) => {
    const variantStyles = {
      critical: {
        bg: "bg-[#FFE9E9]",
        text: "text-[#BF1313]",
        label: "text-[#BF1313]",
        border: "border-[#BF1313]"
      },
      warning: {
        bg: "bg-[#FFF8E7]",
        text: "text-[#E69F00]",
        label: "text-[#E69F00]",
        border: "border-[#E69F00]"
      },
      scheduled: {
        bg: "bg-[#07838F1A]",
        text: "text-[#055091]",
        label: "text-[#055091]",
        border: "border-[#055091]"
      },
      total: {
        bg: "bg-[#F5F4F5]",
        text: "text-[#565e5e]",
        label: "text-[#565e5e]",
        border: "border-[#565e5e]"
      }
    };

    const style = variantStyles[variant];

    return (
      <div className={`${style.bg} rounded-lg p-5 border ${style.border}`}>
        <div className={`text-3xl font-bold ${style.text} mb-1`}>
          {value}
        </div>
        <div className={`text-sm ${style.label} font-medium`}>
          {label}
        </div>
      </div>
    );
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        value={criticalRiskEntities}
        label="Critical Risk Entities"
        variant="critical"
      />
      <StatCard
        value={overdueAudits}
        label="Audits Overdue"
        variant="warning"
      />
      <StatCard
        value={scheduledThisYear}
        label="Scheduled This Year"
        variant="scheduled"
      />
      <StatCard
        value={totalEntities}
        label="Total Entities"
        variant="total"
      />
    </div>
  );
}
