import type { Stat } from '@/lib/types/stakeholder.types';

interface StaticsCardProps {
  stat: Stat;
}

function StaticsCard({ stat }: StaticsCardProps) {
  const { title, label, number } = stat;
  return (
    <div className="bg-background p-3 rounded border border-border flex gap-2 flex-col justify-between items-center dark:bg-bg-2">
      <p className="text-center text-secondery text-md">{title}</p>
      <div className="font-semibold text-2xl flex gap-1 text-primary">
        {number}
        {label !== '' && <span>{label}</span>}
      </div>
    </div>
  );
}

export default StaticsCard;
