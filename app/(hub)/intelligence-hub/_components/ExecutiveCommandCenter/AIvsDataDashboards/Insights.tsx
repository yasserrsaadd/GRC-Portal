import type React from "react";
import { CiCircleCheck } from "react-icons/ci";
import { FiInfo } from "react-icons/fi";
import { IoEyeOutline } from "react-icons/io5";

interface InsightItem {
  icon: React.ReactElement;
  periority: "Below" | "Above" | "Watch";
  title: string;
  description: string;
}

const Insights: React.FC = () => {
  const InsightsData: InsightItem[] = [
    {
      icon: <FiInfo />,
      periority: "Below",
      title: "Below Peer Average",
      description: "Your governance score is 3 points below industry median",
    },
    {
      icon: <CiCircleCheck />,
      periority: "Above",
      title: "Above Peer Average",
      description: "Water management efficiency exceeds top quartile",
    },
    {
      icon: <IoEyeOutline />,
      periority: "Watch",
      title: "Watch Competitor",
      description: "Peer A shows strong emissions reduction trend",
    },
  ];

  return (
    <div className="bg-[#FFFFFF] w-full dark:bg-[#1E1E1E] border border-[#E8E7EA] p-5 rounded-lg dark:border-[#444444]">
      <h3 className="text-2xl font-bold text-[#272727] dark:text-[#FFFFFF] mb-4">
        Key Insights
      </h3>
      <div>
        {InsightsData.map((insight, index) => (
          <div
            key={index}
            className={`mb-2 ${
              insight.periority === "Below"
                ? "bg-[#FFE9E9] text-[#E81E1E] dark:bg-[#e6a0a0] dark:text-[#FF4C4C]"
                : insight.periority === "Above"
                ? "bg-[#25E7A11A] text-[#08B12D]"
                : "bg-[#76B3F01A] text-[#007AFF]"
            } border border-[#E8E7EA] dark:border-[#444444] p-3 rounded-lg`}
          >
            <div className="flex gap-2 items-center">
              <span>{insight.icon}</span>
              <h4 className="font-semibold text-[#272727] dark:text-[#FFFFFF]">
                {insight.title}
              </h4>
            </div>
            <p className="dark:text-[#FFFFFF]">{insight.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Insights;