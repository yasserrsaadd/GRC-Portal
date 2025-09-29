import { FeedbackStatics } from "@/lib/types/stakeholder.types";
import { PiTarget } from "react-icons/pi";
import { AiOutlineLineChart } from "react-icons/ai";
import { SlEnergy } from "react-icons/sl";
import FeedbackTrendCard from "./FeedbackTrendCard";
interface TrendsProps {
  trendsData: FeedbackStatics
}

function FeedbackTrends({ trendsData }: TrendsProps) {
  const trends = [
    {
      icon: AiOutlineLineChart,
      value: trendsData?.positiveFeedbackVsLastMonth?.percentChange,
      label: "%",
      title: "Positive feedback vs last month",
    },
    // {
    //   icon: BsRocketTakeoff,
    //   value: "8",
    //   label: "",
    //   title: "Product improvements suggested",
    // },
    {
      icon: SlEnergy,
      value: trendsData?.responseTimeVsLastQuarter?.percentImprovement,
      label: "days",
      title: "Faster response time vs last quarter",
    },
    {
      icon: PiTarget,
      value: trendsData?.followUpCompletionRate,
      label: "%",
      title: "Follow-up completion rate",
    },
  ];


  return (
    <div className="bg-white dark:bg-[#161616] p-5 border border-subtle rounded mt-8">
      <p className="font-bold text-xl mb-4">
        Feedback Trends & Insights
      </p>
      <div className="rounded border-t-2 border-b-2 border-subtle border-l grid grid-cols-1 md:grid-cols-3">
        {trends.map((card, i) => (
          <FeedbackTrendCard card={card} key={i} />
        ))}
      </div>
    </div>
  )
}

export default FeedbackTrends;