interface StatCardProps {
  value: number;
  label: string;
  variant: "critical" | "warning" | "dueSoon" | "scheduled" | "total";
}

export function AuditUniverseStats({ data }: { data: any[] }) {
  // Calculate statistics
  const totalEntities = data.length;
  const criticalRiskEntities = data.filter(item => item.riskLevel === "CRITICAL").length;
  const overdueAudits = data.filter(item => item.coverageStatus === "overdue").length;
  const dueSoonAudits = 6; // You can calculate this based on your logic
  const scheduledThisYear = data.filter(item => item.coverageStatus === "scheduled").length;

  const StatCard = ({ value, label, variant }: StatCardProps) => {
    const variantStyles = {
      critical: "bg-gradient-to-br from-red-500 to-red-600",
      warning: "bg-gradient-to-br from-orange-500 to-orange-600",
      dueSoon: "bg-gradient-to-br from-yellow-400 to-yellow-500",
      scheduled: "bg-gradient-to-br from-blue-500 to-blue-600",
      total: "bg-gradient-to-br from-teal-500 to-teal-600"
    };

    return (
      <div className={`${variantStyles[variant]} rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300`}>
        <div className="text-4xl font-bold text-white mb-1">
          {value}
        </div>
        <div className="text-sm text-white/90 font-medium">
          {label}
        </div>
      </div>
    );
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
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
        value={dueSoonAudits}
        label="Due Soon"
        variant="dueSoon"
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
