import ProgressBar from './ProgressBar';

const CARDS_DATA = [
  { id: 0, label: 'Total Assessments', value: '10' },
  { id: 1, label: 'Completed', value: '2' },
  { id: 2, label: 'In Progress', value: '6' },
  { id: 3, label: 'Not Started', value: '2' },
];

function PRIBoard() {
  return (
    <div className="bg-white dark:bg-[#161616] border border-subtle rounded-md p-5">
      <div className="flex gap-5 items-center justify-between">
        <div className="text-start">
          <h2 className="font-bold text-2xl">
            PRI-Aligned ESG Assessment
          </h2>
          <p className="text-muted">
            Comprehensive due diligence aligned with UN Principles for Responsible Investment
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-2">
          <span className="bg-[#007AFF1A] py-2 px-3 rounded-full text-[#4C44AE] whitespace-nowrap text-[10px] md:text-[14px] font-medium">
            PRI Principle 1 Aligned
          </span>
          <span className="bg-[#E6F7EA] py-2 px-3 rounded-full text-[#34C759] whitespace-nowrap text-[10px] md:text-[14px] font-medium">
            CSRD Compatible
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
        {CARDS_DATA.map((card) => (
          <div key={card.id} className="border border-subtle p-2 text-center rounded-md flex flex-col gap-2">
            <p>{card.label}</p>
            <span
              className={`${
                card.label === 'Total Assessments'
                  ? 'text-[#07838F]'
                  : card.label === 'Completed'
                    ? 'text-[#08B12D]'
                    : card.label === 'In Progress'
                      ? 'text-[#FBB90D]'
                      : card.label === 'Not Started'
                        ? 'text-[#EA0B0B]'
                        : ''
              } font-semibold text-[20px]`}
            >
              {card.value}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-3">
        <ProgressBar />
      </div>
    </div>
  );
}

export default PRIBoard;
