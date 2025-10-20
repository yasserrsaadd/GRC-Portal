interface StatCardProps {
  value: number;
  label: string;
  variant: "critical" | "warning" | "info" | "neutral";
}

export function AuditUniverseStats({ data }: { data: any[] }) {
  // Calculate statistics
  const totalEntities = data.length;
  const criticalRiskEntities = data.filter(item => item.riskLevel === "CRITICAL").length;
  const overdueAudits = data.filter(item => item.coverageStatus === "overdue").length;
  const scheduledThisYear = data.filter(item => item.coverageStatus === "scheduled").length;

  const StatCard = ({ value, label, variant }: StatCardProps) => {
    const variantStyles = {
      critical: "bg-gradient-to-br from-red-50 to-red-100 border-red-200",
      warning: "bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-200",
      info: "bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200",
      neutral: "bg-gradient-to-br from-gray-50 to-gray-100 border-gray-200"
    };

    const textStyles = {
      critical: "text-red-700",
      warning: "text-yellow-700",
      info: "text-blue-700",
      neutral: "text-gray-700"
    };

    return (
      <div className={`${variantStyles[variant]} border rounded-lg p-4`}>
        <div className={`text-3xl font-bold ${textStyles[variant]}`}>
          {value}
        </div>
        <div className={`text-sm ${textStyles[variant]} mt-1`}>
          {label}
        </div>
      </div>
    );
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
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
        variant="info"
      />
      <StatCard
        value={totalEntities}
        label="Total Entities"
        variant="neutral"
      />
    </div>
  );
}
