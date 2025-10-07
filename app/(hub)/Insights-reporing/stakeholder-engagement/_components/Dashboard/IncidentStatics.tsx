const statsData = [
  { label: "Incidents (MTD)", value: "0" },
  { label: "New RAs", value: "0" },
  { label: "Reviewed RAs", value: "0" },
];

function IncidentStatics() {
  return (
    <div className="p-4 bg-white dark:bg-[#161616] mt-8 rounded-md shadow-md">
      <h2 className="font-semibold text-[#272727] dark:text-white text-xl md:text-[20px]">
        Accidents, Incidents & Risk Assessments
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-3 rounded-md border border-subtle mt-3">
        {statsData.map((card, i) => (
          <div
            key={i}
            className={`p-3 text-center flex flex-col ${i !== 0 ? "sm:border-l border-subtle" : ""
              } ${i < statsData.length - 1 ? "border-b border-subtle sm:border-b-0" : ""
              }`}
          >
            <p className="text-accent text-[35px] font-semibold">
              {card.value}
            </p>
            <span className="text-[#525252] dark:text-white">
              {card.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default IncidentStatics