"use client"
import { ScreeningCardTypes } from "@/lib/types/ddiligence.types";
import { useState } from "react";
import { IoMdCheckmark } from "react-icons/io";
import { MdKeyboardArrowUp } from "react-icons/md";
import { MdKeyboardArrowDown } from "react-icons/md";

interface ScreeningCardProps {
  card: ScreeningCardTypes
}

function ScreeningCard({ card }:ScreeningCardProps) {
  const [showDetails, setShowDetails] = useState(false);
  function handleShowDetails() {
    setShowDetails((show) => !show);
  }
  const {
    name,
    score,
    category,
    priority,
    sector,
    recommendation,
    greenFlags,
    date,
    details,
    steps,
  } = card;

  return (
    <div className="border-2 border-subtle p-4 rounded-md">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="font-bold text-[22px]">
            {name}
          </h3>
          <div className="flex gap-2 mt-2">
            <p className="px-3 py-1.5 text-[#EA0B0B] bg-[#FFE9E9] rounded-full text-[12px]">
              {category}
            </p>
            <p
              className={`px-3 py-1.5 ${
                priority === "Low Risk"
                  ? "text-[#FBB90D] bg-[#FFF8E7]"
                  : priority === "High Risk"
                  ? "bg-[#007AFF26] text-[#0088FF]"
                  : ""
              } rounded-full text-[12px]`}
            >
              {priority}
            </p>
            <p className="px-3 py-1.5 text-secondery bg-[#F2F2F7] rounded-full text-[12px]">
              {sector}
            </p>
          </div>
        </div>
        <div className="flex flex-col items-center font-semibold">
          {score}/10
          <span className="font-normal text-muted">AI Score</span>
        </div>
      </div>

      <div className="mt-4">
        <h4 className="font-bold text-[22px] text-start">AI Recommendation</h4>
        <span className="block bg-[#E6F3F4] p-3 rounded-md mt-2 dark:text-black">
          {recommendation}
        </span>
      </div>

      <div className="mt-4">
        <h4 className="font-bold text-[22px] text-start">Green Flags</h4>
        <ul className="bg-[#E6F3F4] p-3 rounded-md mt-2 dark:text-[#272727] flex flex-col gap-2">
          {greenFlags.map((item) => (
            <li key={item} className="flex gap-2 items-center font-semibold">
              <span className="p-1">
                <IoMdCheckmark className="text-white bg-accent rounded-full p-0.5" />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex justify-between mt-2">
        <div>Created: {date}</div>
        <div
          className="flex items-center cursor-pointer text-accent"
          onClick={handleShowDetails}
        >
          {showDetails ? "Show Less" : "Show Details"}
          {showDetails ? <MdKeyboardArrowUp /> : <MdKeyboardArrowDown />}
        </div>
      </div>
      {showDetails && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
          <div className="border-2 border-accent p-4 rounded-md">
            <h4 className="font-semibold text-start">Analysis Details</h4>
            <ul className="mt-3 pl-2 flex flex-col gap-2">
              {details.map((item) => (
                <li
                  key={item}
                  className="flex gap-2 items-center font-semibold"
                >
                  <span className="p-1">
                    <IoMdCheckmark className="text-white bg-accent rounded-full p-0.5" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="border-2 border-accent p-4 rounded-md">
            <h4 className="font-semibold text-start">Next Steps</h4>
            <ul className="mt-3 pl-2 flex flex-col gap-2">
              {steps.map((item) => (
                <li
                  key={item}
                  className="flex gap-2 items-center font-semibold"
                >
                  <span className="p-1">
                    <IoMdCheckmark className="text-white bg-accent rounded-full p-0.5" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

export default ScreeningCard;
