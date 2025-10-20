export const getRiskLevelStyles = (level: string): string => {
  switch (level) {
    case "CRITICAL":
      return "bg-red-100 text-red-700 border-red-200";
    case "HIGH":
      return "bg-orange-100 text-orange-700 border-orange-200";
    case "MEDIUM":
      return "bg-yellow-100 text-yellow-700 border-yellow-200";
    case "LOW":
      return "bg-green-100 text-green-700 border-green-200";
    default:
      return "bg-gray-100 text-gray-700 border-gray-200";
  }
};

export const getCoverageStatusConfig = (status: string) => {
  switch (status) {
    case "overdue":
      return {
        icon: "AlertTriangle",
        text: "Overdue",
        className: "bg-red-50 text-red-700 border-red-200"
      };
    case "scheduled":
      return {
        icon: "Calendar",
        text: "Scheduled",
        className: "bg-blue-50 text-blue-700 border-blue-200"
      };
    case "on-track":
      return {
        icon: "CheckCircle2",
        text: "On Track",
        className: "bg-green-50 text-green-700 border-green-200"
      };
    default:
      return {
        icon: null,
        text: status,
        className: "bg-gray-50 text-gray-700 border-gray-200"
      };
  }
};
