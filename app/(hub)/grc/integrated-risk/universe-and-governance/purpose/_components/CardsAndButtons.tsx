import { Check } from 'lucide-react';

const CARD_BASE_CLASS = 'flex-1 bg-[#F7F9FB] p-6 border-l-4 rounded-l-lg border-[#07838f] flex flex-col items-center justify-center';

type TimelineInfoCardProps = {
  heading: string;
  subheading: string;
  subheadingClassName?: string;
};

type TimelineInfoEntry = TimelineInfoCardProps & { id: string };

const TIMELINE_ENTRIES: TimelineInfoEntry[] = [
  {
    id: 'q1-2025',
    heading: 'Q1 2025',
    subheading: 'Independence Review',
    subheadingClassName: 'text-[#412929]',
  },
  {
    id: 'gias-2025',
    heading: 'GIAS 2025',
    subheading: 'Standards Framework',
  },
  {
    id: 'dec-2025',
    heading: 'Dec 2025',
    subheading: 'Next Charter Review',
  },
];

function TimelineStatusCard() {
  return (
    <div className={CARD_BASE_CLASS}>
      <div className="w-8 h-8 bg-[#08B12D] rounded-sm flex items-center justify-center mb-3">
        <Check className="w-5 h-5 text-white" />
      </div>
      <div className="text-center">
        <div className="text-sm font-medium text-[#525252]">Charter Status</div>
      </div>
    </div>
  );
}

function TimelineInfoCard({ heading, subheading, subheadingClassName }: TimelineInfoCardProps) {
  return (
    <div className={CARD_BASE_CLASS}>
      <div className="text-center">
        <div className="text-lg font-bold text-[#07838F] mb-1">{heading}</div>
        <div className={`text-xs text-[#525252] ${subheadingClassName ?? ''}`.trim()}>{subheading}</div>
      </div>
    </div>
  );
}

export default function CardsAndButtons() {
  return (
    <div className="mx-auto p-6">
      <div className="flex gap-3">
        <TimelineStatusCard />
        {TIMELINE_ENTRIES.map(({ id, ...entry }) => (
          <TimelineInfoCard key={id} {...entry} />
        ))}
      </div>
    </div>
  );
}