"use client"
import { useState } from "react";
import { AiOutlineLineChart } from "react-icons/ai";
import { IoMdCheckmark } from "react-icons/io";
import { MdKeyboardArrowDown, MdKeyboardArrowUp } from "react-icons/md";

function AnalysisCard({ card }) {
  const {
    title,
    score,
    category,
    priority,
    sector,
    valuePotential,
    recommendation,
    valueCreationLevers,
    date,
    details,
    steps,
  } = card;

  const [showDetails, setShowDetails] = useState(false);

  function handleShowDetails() {
    setShowDetails((show) => !show);
  }

  return (
    <div className="border p-5 rounded-lg dark:bg-[#1E1E1E]">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-start text-[#272727] dark:text-white font-bold text-[22px]">
            {title}
          </h3>
          <div className="flex gap-2 mt-2">
            <p className="px-3 py-1.5 text-[#0088FF] bg-[#D9EBFF] rounded-full text-[12px]">
              {category}
            </p>
            <p
              className={`px-3 py-1.5 ${
                priority === "Low Risk"
                  ? "text-[#FBB90D] bg-[#FFF8E7]"
                  : priority === "High Risk"
                  ? "bg-[#007AFF26] text-[#0088FF]"
                  : priority === "Medium Risk"
                  ? "bg-[#F8CB5D59] text-[#9F651D]"
                  : ""
              } rounded-full text-[12px]`}
            >
              {priority}
            </p>
            <p className="px-3 py-1.5 text-[#565E5E] bg-[#F2F2F7] rounded-full text-[12px]">
              {sector}
            </p>
          </div>
        </div>
        <div className="flex flex-col items-center font-semibold">
          {score}
          <span className="font-normal text-[#556262]">AI Score</span>
        </div>
      </div>

      <div className="mt-5 bg-[#E6F7EA] p-4 rounded-md flex justify-between items-center">
        <div className="text-start">
          <h4 className="font-bold text-[18px] dark:text-[black]">
            Value Creation Potential
          </h4>
          <span className="text-[#34C759] text-3xl dark:text-[black]">
            {valuePotential}
          </span>
        </div>
        <span>
          <AiOutlineLineChart color="#34C759" size={40} />
        </span>
      </div>

      <div className="mt-4 text-[#272727] dark:text-white text-start">
        <h4 className="font-bold text-[22px]">AI Recommendation</h4>
        <span className="block bg-[#07838F1A] p-3 rounded-xl mt-2">
          {recommendation}
        </span>
      </div>

      <div className="mt-4">
        <h4 className="text-[22px] font-bold text-start">
          Value Creation Levers
        </h4>
        <div className="mt-4 grid grid-cols-1 gap-3">
          {valueCreationLevers.map((cer) => (
            <div
              key={cer.id}
              className="border p-3 rounded-lg flex items-center justify-between"
            >
              <div>
                <h5 className="text-[20px] font-bold">{cer.name}</h5>
                <p className="font-semibold text-[16px] text-start text-[#525252]">
                  Timeframe: {cer.timeFrame}
                </p>
              </div>
              <div>
                <span className="text-[#08B12D] font-medium">
                  {cer.potentialValue}
                </span>
                <p className="text-[#556262]">Potential Value</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-between mt-2">
        <div>Created: {date}</div>
        <div
          className="flex items-center cursor-pointer text-primary"
          onClick={handleShowDetails}
        >
          {showDetails ? "Show Less" : "Show Details"}
          {showDetails ? <MdKeyboardArrowUp /> : <MdKeyboardArrowDown />}
        </div>
      </div>
      {showDetails && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
          <div className="border-2 border-[#07838F] p-4 rounded-2xl">
            <h4 className="font-semibold text-start">Analysis Details</h4>
            <ul className="mt-3 pl-2 flex flex-col gap-2">
              {details.map((item) => (
                <li
                  key={item}
                  className="flex gap-2 items-center font-semibold"
                >
                  <span className="p-1">
                    <IoMdCheckmark className="text-white bg-[#07838F] rounded-full p-0.5" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="border-2 border-[#07838F] p-4 rounded-2xl">
            <h4 className="font-semibold text-start">Next Steps</h4>
            <ul className="mt-3 pl-2 flex flex-col gap-2">
              {steps.map((item) => (
                <li
                  key={item}
                  className="flex gap-2 items-center font-semibold"
                >
                  <span className="p-1">
                    <IoMdCheckmark className="text-white bg-[#07838F] rounded-full p-0.5" />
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

export default AnalysisCard;
