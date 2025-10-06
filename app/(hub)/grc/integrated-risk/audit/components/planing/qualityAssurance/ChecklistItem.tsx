import { FaCheckCircle } from "react-icons/fa";

interface ChecklistItemProps {
  label: string;
  completed?: boolean;
}

export default function ChecklistItem({ label, completed = true }: ChecklistItemProps) {
  return (
    <div className="flex items-center gap-2 text-sm text-color-primary">
      <FaCheckCircle
        className={`text-base ${completed ? "text-color-primary" : "text-color-secondery"}`}
      />
      <span>{label}</span>
    </div>
  );
}
