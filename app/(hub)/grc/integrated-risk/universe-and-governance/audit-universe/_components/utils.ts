export const getRiskLevelStyles = (level: string): string => {
  switch (level) {
    case "CRITICAL":
      return "px-3 py-1.5 text-xs bg-gradient-to-r from-red-500 to-red-600 text-white shadow-md";
    case "HIGH":
      return "px-3 py-1.5 text-xs bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-md";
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
        className: "inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-full border bg-red-100 text-red-800 border-red-200"
      };
    case "scheduled":
      return {
        icon: "Calendar",
        text: "Scheduled",
        className: "inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-full border bg-blue-100 text-blue-800 border-blue-200"
      };
    case "on-track":
      return {
        icon: "CheckCircle2",
        text: "On Track",
        className: "inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-full border bg-green-100 text-green-800 border-green-200"
      };
    case "due-soon":
      return {
        icon: "CheckCircle2",
        text: "Due Soon",
        className: "inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-full border bg-amber-100 text-amber-800 border-amber-200"
      };
    case "never-audited":
      return {
        icon: "CheckCircle2",
        text: "Never Audited",
        className: "inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-full border bg-gray-100 text-gray-800 border-gray-200"
      };
    default:
      return {
        icon: null,
        text: status,
        className: "bg-gray-50 text-gray-700 border-gray-200"
      };
  }
};
