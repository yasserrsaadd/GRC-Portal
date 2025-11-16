interface StatCardProps {
  value: number;
  label: string;
  variant: "critical" | "warning" | "scheduled" | "total";
}

interface StatsProps {
  totalItems: number;
  stats: {
    scheduledThisYear: number;
    auditsOverdue: number;
    criticalRiskEntities: number;
  };
}

export function AuditUniverseStats({ totalItems, stats }: StatsProps) {

  const StatCard = ({ value, label, variant }: StatCardProps) => {
    const variantStyles = {
      critical: {
        bg: "bg-danger-muted/30",
        text: "text-danger-active",
        label: "text-danger-active",
        border: "border-danger"
      },
      warning: {
        bg: "bg-warning-muted/30",
        text: "text-warning-active",
        label: "text-warning-active",
        border: "border-warning"
      },
      scheduled: {
        bg: "bg-info-muted/30",
        text: "text-info-active",
        label: "text-info-active",
        border: "border-info"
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
        value={stats.criticalRiskEntities}
        label="Critical Risk Entities"
        variant="critical"
      />
      <StatCard
        value={stats.auditsOverdue}
        label="Audits Overdue"
        variant="warning"
      />
      <StatCard
        value={stats.scheduledThisYear}
        label="Scheduled This Year"
        variant="scheduled"
      />
      <StatCard
        value={totalItems}
        label="Total Entities"
        variant="total"
      />
    </div>
  );
}
