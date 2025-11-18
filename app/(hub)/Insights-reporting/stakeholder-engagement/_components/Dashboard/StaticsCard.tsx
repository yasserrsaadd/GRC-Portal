import type { StaticsCardProps } from '@/lib/types/stakeholder.types';
import { FaArrowUpLong } from 'react-icons/fa6';

function StaticsCard({ card }: { card: StaticsCardProps }) {
  const Icon = card.icon;
  return (
    <div className="p-4 bg-background shadow-md rounded-md dark:bg-bg-2">
      <div className="flex justify-between">
        <div style={{ backgroundColor: card.background }} className="rounded-md p-2">
          <Icon color={card.color} size={28} />
        </div>
        <p className="font-bold text-[20px]">{card.value}</p>
      </div>
      <div className="flex justify-between mt-5">
        <p className="text-success flex gap-1 items-center">
          0.43% <FaArrowUpLong size={12} />
        </p>
        <p>{card.title}</p>
      </div>
    </div>
  );
}

export default StaticsCard;
