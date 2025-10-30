import { useState } from "react";
import { FaArrowRightLong } from "react-icons/fa6";

const Management = ({ name, icon, color, Cards, bannel, largCard }:{
    name: string;
    icon: React.ReactNode;
    color: string;
    Cards: { building: string; number: string; isLive: boolean }[];
    bannel: { number: string; description: string }[];
    largCard: { number: number; description: string }[];
}) => {
  const [active, setActive] = useState("Real Time");

  return (
    <div className="border w-full border-[#E8E7EA] flex flex-col gap-4 sm:gap-5 p-3 sm:p-5 rounded-2xl dark:border-[#333333]">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div className="text-base sm:text-lg text-[#272727] dark:text-[#FFFFFF] font-semibold flex items-center gap-2">
          {icon && (
            <span className="h-7 w-7 sm:h-8 sm:w-8 rounded-full bg-[#07838F1A] flex items-center justify-center text-[#07838F]">
              {icon}
            </span>
          )}
          {name}
        </div>
        <div className="bg-[#07838F1A] text-[#07838F] flex px-2 sm:px-3 items-center py-1.5 sm:py-2 gap-1 rounded-full text-xs">
          <div
            onClick={() => setActive("Real Time")}
            className={`${
              active === "Real Time" ? "bg-white" : ""
            } px-2 sm:px-3 py-1 rounded-full cursor-pointer font-semibold`}
          >
            Real Time
          </div>
          <div
            onClick={() => setActive("Predicted")}
            className={`px-2 sm:px-3 py-1 rounded-full cursor-pointer font-semibold ${
              active === "Predicted" ? "bg-white" : ""
            }`}
          >
            Predicted
          </div>
        </div>
      </div>
      <div
        className={`flex flex-col sm:flex-row ${
          active === "Real Time" ? "justify-center" : "justify-between"
        } gap-3 sm:gap-4`}
      >
        <div className="flex-1 dark:bg-[#2C2C2C] p-3 sm:p-4 rounded-lg border border-[#007AFF] flex flex-col items-center gap-2">
          <span className="text-base sm:text-lg lg:text-xl font-semibold text-[#007AFF]">
            Physical Meters
          </span>
          <span className="text-2xl sm:text-3xl font-semibold text-[#007AFF]">{largCard[0].number}</span>
          <span className="dark:text-[#FFFFFF] text-[#1E1E1E] text-sm sm:text-base">{largCard[0].description}</span>
        </div>
        {active === "Predicted" && (
          <FaArrowRightLong className="text-[#08B12D] text-2xl sm:text-3xl lg:text-4xl self-center rotate-90 sm:rotate-0" />
        )}
        {active === "Predicted" && (
          <div className="flex-1 dark:bg-[#2C2C2C] p-3 sm:p-4 rounded-lg border border-[#08B12D] flex flex-col items-center gap-2">
            <span className="text-base sm:text-lg lg:text-xl font-semibold text-[#08B12D]">
              Digital Model
            </span>
            <span className="text-2xl sm:text-3xl font-semibold text-[#08B12D]">{largCard[1].number}</span>
            <span className="dark:text-[#FFFFFF] text-[#1E1E1E] text-sm sm:text-base">
              {largCard[1].description}
            </span>
          </div>
        )}
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-3 justify-between gap-3 sm:gap-4">
        {Cards.map((card, index) => (
          <div
            key={index}
            className="flex flex-col items-center p-3 sm:p-4 lg:p-5 rounded-lg gap-2 text-[#272727] dark:text-[#FFFFFF] bg-[#F7F9FB] dark:bg-[#2C2C2C] w-full"
          >
            <span
              className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full" style={{ backgroundColor: color }}
            ></span>
            <span className="font-medium text-xs sm:text-sm text-center">{card.building}</span>
            <span className="text-xl sm:text-2xl lg:text-3xl font-medium">{card.number}</span>
            <span className="font-medium text-xs sm:text-sm">
              {card.isLive ? "Live" : "Offline"}
            </span>
          </div>
        ))}
      </div>
      <div className="flex bg-[#F7F9FB] gap-2 sm:gap-3 lg:gap-5 dark:bg-transparent justify-between items-end h-48 sm:h-64 lg:h-96 p-2 sm:p-3 rounded-lg">
        <div className="h-32 sm:h-40 lg:h-52 flex-1" style={{ backgroundColor: color }} ></div>
        <div className="h-36 sm:h-44 lg:h-56 flex-1" style={{ backgroundColor: color }} ></div>
        <div className="h-28 sm:h-36 lg:h-48 flex-1" style={{ backgroundColor: color }} ></div>
        <div className="h-40 sm:h-48 lg:h-60 flex-1" style={{ backgroundColor: color }} ></div>
        <div className="h-20 sm:h-24 lg:h-28 flex-1" style={{ backgroundColor: color }} ></div>
        <div className="h-36 sm:h-44 lg:h-56 flex-1" style={{ backgroundColor: color }} ></div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-2 gap-3 sm:gap-4 lg:gap-5">
        {bannel.map((item, index) => (
          <div
            key={index}
            className="bg-[#F7F9FB] flex flex-col gap-2 sm:gap-3 items-center p-3 sm:p-4 lg:p-5 dark:bg-transparent rounded-md"
            style={{ borderLeft: `4px solid ${color}` }}
          >
            <span className="text-2xl sm:text-3xl font-semibold" style={{ color: color }}>
              {item.number}
            </span>
            <span className="text-sm sm:text-base lg:text-lg text-center text-[#272727] dark:text-[#FFFFFF]">
              {item.description}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Management;
