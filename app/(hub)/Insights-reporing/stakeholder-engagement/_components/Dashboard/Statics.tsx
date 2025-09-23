import { FaCalendar } from "react-icons/fa";
import { BiSolidBellRing } from "react-icons/bi";
import { PiSigmaBold } from "react-icons/pi";
import StaticsCard from "./StaticsCard";
import { StaticsCardProps } from "@/lib/types/stakeholder.types";

const DATA: StaticsCardProps[] = [
  {
    title: "Total Interactions",
    value: 15,
    icon: PiSigmaBold,
    color: "#60A5FA",
    background: "#93C5FD",
  },
  {
    title: "Open Interactions",
    value: 12,
    icon: FaCalendar,
    color: "#00C7BE",
    background: "#CCF4F2",
  },
  {
    title: "Closed Interaction",
    value: 1,
    icon: BiSolidBellRing,
    color: "#F4B351",
    background: "#FFF5CC",
  },
];


function Statics() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {DATA.map((card, i) => (
        <StaticsCard key={i} card={card} />
      ))}
    </div>
  )
}

export default Statics