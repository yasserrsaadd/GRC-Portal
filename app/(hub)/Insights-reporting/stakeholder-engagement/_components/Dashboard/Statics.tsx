import type { StaticsCardProps, StaticsProps } from '@/lib/types/stakeholder.types';
import { BiSolidBellRing } from 'react-icons/bi';
import { FaCalendar } from 'react-icons/fa';
import { PiSigmaBold } from 'react-icons/pi';
import StaticsCard from './StaticsCard';

function Statics({ data }: StaticsProps) {
  const DATA: StaticsCardProps[] = [
    {
      title: 'Total Interactions',
      value: data.total,
      icon: PiSigmaBold,
      color: '#60A5FA',
      background: '#93C5F0',
    },
    {
      title: 'Open Interactions',
      value: data.open,
      icon: FaCalendar,
      color: '#00C7BE',
      background: '#CCF4F2',
    },
    {
      title: 'Closed Interaction',
      value: data.closed,
      icon: BiSolidBellRing,
      color: 'var(--warning)',
      background: '#FFF5CC',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {DATA.map((card, i) => (
        <StaticsCard key={i} card={card} />
      ))}
    </div>
  );
}

export default Statics;
