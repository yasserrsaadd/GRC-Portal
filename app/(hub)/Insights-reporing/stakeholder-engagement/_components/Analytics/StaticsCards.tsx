const BOARD = [
  {
    value: "ICT, Safety – Near Miss, Operational",
    label: "Top Incident Types",
  },
  {
    value: "3.2 days",
    label: "Avg Time to Close",
  },
  {
    value: "12%",
    label: "Feedback → Incident Escalations",
  },
];

function StaticsCards() {
  return (
    <div className="mt-8 bg-white dark:bg-[#161616] rounded-md shadow-md">
      <div className="border border-subtle rounded-md grid grid-cols-1 lg:grid-cols-3">
        {BOARD.map((item, i) => (
          <div
            key={i}
            className={`p-5 text-center ${i !== 0 ? " sm:border-l border-subtle" : ""} ${i !== BOARD.length - 1 ? "border-b border-subtle lg:border-b-0" : ""
              } flex flex-col justify-between gap-5`}
          >
            <p className="text-accent font-semibold text-[20px]">{item.value}</p>
            <span className="text-secondery text-[18px]">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default StaticsCards;