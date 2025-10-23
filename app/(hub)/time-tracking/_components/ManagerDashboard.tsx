interface Log {
  activity_type: string;
  company_id: number;
  created_at: string;
  created_by: number;
  date: string;
  description: string;
  engagement: string;
  hours_worked: string;
  id: number;
  status: string;
  updated_at: string;
}

interface ManagerDashboardProps {
  logs: Log[];
  getWeekEnding: (dateString: string) => string;
}

function ManagerDashboard({ logs, getWeekEnding }: ManagerDashboardProps) {
  // Calculate statistics
  const weeks = new Set<string>();
  const hoursByWeek: { [week: string]: number } = {};

  logs.forEach((log) => {
    const week = getWeekEnding(log.date);
    weeks.add(week);
    hoursByWeek[week] = (hoursByWeek[week] || 0) + parseFloat(log.hours_worked || '0');
  });

  const totalHours = logs.reduce((sum, log) => sum + parseFloat(log.hours_worked || '0'), 0);
  const weekCount = weeks.size || 1;
  const avgHoursPerWeek = (totalHours / weekCount).toFixed(1);

  const pendingApprovals = logs.filter((log) => log.status === 'PENDING').length;
  const approvedCount = logs.filter((log) => log.status === 'APPROVED').length;
  const declinedCount = logs.filter((log) => log.status === 'DECLINED').length;

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-5 bg-bg-light p-5 text-center rounded-md border border-border-muted">
      <div className="p-4">
        <div className="text-text-muted">Avg Hours/Week</div>
        <div className=" font-bold ">{avgHoursPerWeek}</div>
      </div>
      <div className="p-4">
        <div className="text-text-muted">Pending Approvals</div>
        <div className="font-bold">{pendingApprovals}</div>
      </div>
      <div className="p-4">
        <div className="text-text-muted">Approved</div>
        <div className="font-bold">{approvedCount}</div>
      </div>
      <div className="p-4">
        <div className="text-text-muted">Declined</div>
        <div className="font-bold">{declinedCount}</div>
      </div>
    </div>
  );
}

export default ManagerDashboard;
