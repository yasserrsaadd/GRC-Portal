import type React from "react";

interface AlertItem {
  periority: string;
  title: string;
}

const CriticalAlerts: React.FC = () => {
  const Alerts: AlertItem[] = [
    {
      periority: "2.5",
      title: "Indigenous & Cultural",
    },
    {
      periority: "2.5",
      title: "Land & Biodiversity",
    },
    {
      periority: "2.5",
      title: "Resource Efficiency",
    },
  ];

  return (
    <div className="bg-[#FFFFFF] w-full dark:bg-[#1E1E1E] border border-[#E8E7EA] p-5 rounded-lg dark:border-[#444444]">
      <h3 className="text-2xl font-bold text-[#272727] dark:text-[#FFFFFF] mb-4">
        Critical alerts and priorities
      </h3>
      <div className="mb-4">
        {Alerts.map((insight, index) => (
          <div
            key={index}
            className="flex justify-between border-b-2 border-[#E8E7EA] dark:border-b-[#444444] p-4"
          >
            <h4 className="font-medium text-[#272727] dark:text-[#FFFFFF]">
              {insight.title}
            </h4>
            <p className="font-semibold text-[#E81E1E]">{insight.periority}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CriticalAlerts;