interface BoardCardProps {
  card: {
    title: string;
    number: number;
  }
}

function BoardCard({ card }: BoardCardProps) {
  const { title, number } = card;
  return (
    <div className="border-2 border-subtle p-5 flex flex-col gap-3 items-center rounded-md">
      <p className="text-[#272727] dark:text-white text-[22px]">{title}</p>
      <span
        className={`text-3xl font-semibold ${title === "Low Risk"
          ? "text-[#FBB90D]"
          : title === "High Risk"
            ? "text-[#0088FF]"
            : "text-[#07838F]"
          }`}
      >
        {number}
      </span>
    </div>
  );
}

export default BoardCard;
