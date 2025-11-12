'use client';

interface TaskStatus {
  label: string;
  count: number;
  color: string;
}

export default function TaskStatusBreakdown() {
  const statuses: TaskStatus[] = [
    { label: 'Past Due', count: 11, color: 'var(--danger)' },
    { label: 'Incomplete', count: 15, color: 'var(--text-subtle)' },
    { label: 'Upcoming', count: 5, color: 'var(--info)' },
    { label: 'Finished', count: 9, color: 'var(--success)' },
  ];

  const totalTasks = statuses.reduce((sum, status) => sum + status.count, 0);

  // Calculate angles for donut chart
  let currentAngle = -90; // Start from top
  const segments = statuses.map((status) => {
    const percentage = (status.count / totalTasks) * 100;
    const angle = (percentage / 100) * 360;
    const startAngle = currentAngle;
    currentAngle += angle;
    return {
      ...status,
      percentage,
      startAngle: (startAngle * Math.PI) / 180,
      endAngle: ((startAngle + angle) * Math.PI) / 180,
    };
  });

  const radius = 110;
  const innerRadius = 70;
  const centerX = 128;
  const centerY = 128;

  const createArcPath = (startAngle: number, endAngle: number, innerRadius: number, outerRadius: number) => {
    const startX = centerX + outerRadius * Math.cos(startAngle);
    const startY = centerY + outerRadius * Math.sin(startAngle);
    const endX = centerX + outerRadius * Math.cos(endAngle);
    const endY = centerY + outerRadius * Math.sin(endAngle);
    const largeArcFlag = endAngle - startAngle > Math.PI ? 1 : 0;

    const path = [
      `M ${centerX + innerRadius * Math.cos(startAngle)} ${centerY + innerRadius * Math.sin(startAngle)}`,
      `L ${startX} ${startY}`,
      `A ${outerRadius} ${outerRadius} 0 ${largeArcFlag} 1 ${endX} ${endY}`,
      `L ${centerX + innerRadius * Math.cos(endAngle)} ${centerY + innerRadius * Math.sin(endAngle)}`,
      `A ${innerRadius} ${innerRadius} 0 ${largeArcFlag} 0 ${centerX + innerRadius * Math.cos(startAngle)} ${centerY + innerRadius * Math.sin(startAngle)}`,
      'Z',
    ].join(' ');

    return path;
  };

  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-text mb-6">Task Status Breakdown</h3>

      <div className="flex flex-col items-center justify-center">
        {/* Donut Chart */}
        <div className="relative w-64 h-64 mb-6">
          <svg width="256" height="256" viewBox="0 0 256 256" className="transform -rotate-90">
            {segments.map((segment, index) => {
              return (
                <path
                  key={index}
                  d={createArcPath(segment.startAngle, segment.endAngle, innerRadius, radius)}
                  style={{ fill: segment.color }}
                />
              );
            })}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <p className="text-3xl font-bold text-text">{totalTasks}</p>
            <p className="text-sm text-text-muted">Total Tasks</p>
          </div>
        </div>

        {/* Legend */}
        <div className="grid grid-cols-2 gap-4 w-full">
          {statuses.map((status) => (
            <div key={status.label} className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full" style={{ backgroundColor: status.color }} />
              <span className="text-sm text-text">
                {status.label} ({status.count})
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

