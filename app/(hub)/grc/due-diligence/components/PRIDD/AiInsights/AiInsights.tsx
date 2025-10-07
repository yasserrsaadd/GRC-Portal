import { Button } from '@/components/common';
import InsightsProgress from './InsightsProgress';

const BOARD = [
  { label: 'Total Analyses', value: '4' },
  { label: 'Total Value Identified', value: '€4.2M' },
  { label: 'Avg Quality Score', value: '8.2' },
  { label: 'Completed', value: '3' },
];

function AiInsights() {
  return (
    <div className='mb-8'>
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-2xl text-start">AI Market Insights</h2>

        <div className="pr-5">
          <Button variant="PRIMARY">Re-Assess</Button>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-4">
        <InsightsProgress
          title="ESG Premium Increasing"
          color="#0088FF"
          info="Companies with strong ESG practices trade at 15% premium in current market"
          progress={89}
          topic="Market analysis of 500+ transactions"
        />
        <InsightsProgress
          title="Supply Chain Vulnerability"
          color="#E81E1E"
          info="Manufacturing sector showing 23% higher supply chain risks in emerging markets"
          progress={82}
          topic="Real-time risk monitoring"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 mt-6 bg-white dark:bg-[#161616] rounded-md border border-subtle">
        {BOARD.map((card, i) => (
          <div
            key={i}
            className={`p-4 text-center flex flex-col gap-2 ${
              i !== 0 ? 'border-l border-subtle' : ''
            } ${i === 0 || i === 1 || i === 2 ? 'border-b border-subtle md:border-b-0' : ''}`}
          >
            <p className="font-semibold text-[18px]">{card.label}</p>
            <span
              className={`font-medium text-3xl ${
                card.label === 'Total Analyses'
                  ? 'text-[#0088FF]'
                  : card.label === 'Total Value Identified'
                    ? 'text-[#34C759]'
                    : card.label === 'Avg Quality Score'
                      ? 'text-[#6155F5]'
                      : card.label === 'Completed'
                        ? 'text-[#EA0B0B]'
                        : ''
              }`}
            >
              {card.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AiInsights;
