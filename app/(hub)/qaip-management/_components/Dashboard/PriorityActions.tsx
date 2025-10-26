function PriorityActions() {
  const priorities = [
    {
      level: 'High Priority',
      levelColor: '#BF1313',
      description: 'Complete annual independence certifications',
      impact: '+8% conformance',
      badge: 'Fix',
      badgeColor: '#BF1313',
    },
    {
      level: 'Medium Priority',
      levelColor: '#E69F00',
      description: 'Document performance measurement framework',
      impact: '+5% conformance',
      badge: 'Review',
      badgeColor: '#E69F00',
    },
    {
      level: 'Low Priority',
      levelColor: '#359A9B',
      description: 'Update working paper templates',
      impact: '+2% conformance',
      badge: 'Plan',
      badgeColor: '#359A9B',
    },
  ];

  return (
    <div className="p-4 border border-border-muted rounded-md bg-[#FAFBFA] dark:bg-transparent">
      <h3 className="text-primary text-2xl font-bold mb-6">Priority Actions</h3>

      <div className="space-y-4">
        {priorities.map((priority, index) => (
          <div
            key={index}
            className="w-full p-4 border-l-4 border border-border-muted  bg-white dark:bg-transparent flex items-center justify-between"
            style={{ borderLeftWidth: '4px', borderLeftColor: priority.levelColor }}
          >
            <div className="flex-1">
              <h4 className="font-bold" style={{ color: priority.levelColor }}>
                {priority.level}
              </h4>
              <p className="text-sm mb-3 font-medium text-muted">{priority.description}</p>
              <p className="text-xs text-muted">Impact: {priority.impact}</p>
            </div>

            <div className="ml-4">
              <span
                className="min-w-[70px] text-center block py-1 rounded-xl text-sm font-medium text-white"
                style={{ backgroundColor: priority.badgeColor }}
              >
                {priority.badge}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PriorityActions;
