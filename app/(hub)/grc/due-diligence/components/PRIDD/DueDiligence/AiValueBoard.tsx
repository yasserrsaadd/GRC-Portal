import { AiOutlineLineChart } from 'react-icons/ai';
import { CgFileDocument } from 'react-icons/cg';
import { AiOutlineCheckCircle } from 'react-icons/ai';
import { BsStars } from 'react-icons/bs';
import { ValueData } from '@/data/DueDiligence';

const iconComponents = {
  AiOutlineLineChart,
  CgFileDocument,
  AiOutlineCheckCircle,
  BsStars,
};

function AiValueBoard() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4  bg-white dark:bg-[#161616] border border-subtle rounded-md">
      {ValueData.map((card, i) => {
        const IconComponent = iconComponents[card.icon as keyof typeof iconComponents];
        return (
          <div
            key={i}
            className={`p-4 text-center ${i !== 0 ? 'border-l border-subtle' : ''} ${
              i === 0 || i === 1 || i === 2 ? 'border-b border-subtle lg:border-b-0' : ''
            } `}
          >
            <div className="flex items-center gap-3 justify-center">
              <span>{IconComponent ? <IconComponent color={card.color} size={22} /> : null}</span>
              <p className="font-semibold text-[18px] whitespace-nowrap">{card.label}</p>
            </div>
            <p
              className={`${
                card.label === 'Total Value Potential'
                  ? 'text-[#34C759]'
                  : card.label === 'Active Analyses'
                    ? 'text-[#0088FF]'
                    : card.label === 'Avg AI Score'
                      ? 'text-[#6155F5]'
                      : 'text-[#C33729]'
              } text-[30px] font-medium`}
            >
              {card.cur}
              {card.value}
            </p>
          </div>
        );
      })}
    </div>
  );
}

export default AiValueBoard;
