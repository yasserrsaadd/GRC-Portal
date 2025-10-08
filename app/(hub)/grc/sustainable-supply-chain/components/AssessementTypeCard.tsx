import type React from 'react'
import { FaCheckCircle } from 'react-icons/fa'
import { FaArrowRightLong } from "react-icons/fa6";

interface AssessementTypeCardProps {
  clickFunction: (type: string) => void;
  type: string;
  icon: React.ReactNode;
  title: string;
  subTitle: string;
  detailsList: string[];
}
const AssessementTypeCard: React.FC<AssessementTypeCardProps> = ({ clickFunction, type, icon, title, subTitle, detailsList }) => {
  return (
    <button
      onClick={() => clickFunction(type)}
      className="relative cursor-pointer rounded-3xl w-full border-2 p-6 shadow-sm transition-all text-left"
    >
      <div className="flex bg-inset justify-center items-center w-16 h-16 rounded-full mb-4">
        {icon}
      </div>
      <h2 className="text-[22px] font-semibold mb-1">
        {title}
      </h2>
      <p className="text-base mt-1 mb-3">
        {subTitle}
      </p>
      <div className="flex max-md:flex-col justify-between mt-4 p-4 rounded-lg">
        <div>
          {detailsList.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-2 mb-2 last:mb-0"
            >
              <FaCheckCircle className="text-lg" />
              <span className="text-base">
                {item}
              </span>
            </div>
          ))}
        </div>
        <h5 className="self-end font-semibold mt-4 flex gap-2 items-center hover:underline cursor-pointer">
          Start Assessment <FaArrowRightLong />
        </h5>
      </div>
    </button>
  );
};



export default AssessementTypeCard