function DomainPerformance() {
  const domains = [
    { name: "Purpose & Authority", percentage: 95, color: "#00C0A9" },
    { name: "Ethics & Professionalism", percentage: 68, color: "#E69F00" },
    { name: "Governing", percentage: 87, color: "#00C0A9" },
    { name: "Managing", percentage: 75, color: "#E69F00" },
    { name: "Performing", percentage: 92, color: "#00C0A9" },
  ];

  return (
    <div className="p-4 border border-subtle rounded-md bg-[#FAFBFA] dark:bg-transparent">
      <h3 className="text-accent text-2xl font-bold mb-6">Priority Actions</h3>
      
      <div className="space-y-4">
        {domains.map((domain, index) => (
          <div key={index} className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-foreground">
                {domain.name}
              </span>
              <span className="text-sm font-semibold text-foreground">
                {domain.percentage}%
              </span>
            </div>
            
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
              <div
                className="h-2.5 rounded-full transition-all duration-300"
                style={{
                  width: `${domain.percentage}%`,
                  backgroundColor: domain.color,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DomainPerformance;