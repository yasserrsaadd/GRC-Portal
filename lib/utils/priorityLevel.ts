interface PriorityColors {
  top: string;
  high: string;
  medium: string;
  low: string;
}

type PriorityLevel = keyof PriorityColors;

export default function priorityLevelColor(priority: string): string | undefined {
  const colors: PriorityColors = {
    top: "#AB0202",
    high: "#FF6007",
    medium: "#FFAB07",
    low: "#01BD36",
  };

  return colors[priority.toLowerCase() as PriorityLevel];
}
