interface BoardCardProps {
  card: {
    title: string;
    number: number;
  }
}

function BoardCard({ card }: BoardCardProps) {
  const { title, number } = card;
  return (
    <div className="border border-subtle p-5 flex flex-col gap-3 items-center rounded-md">
      <p className="text-text dark:text-white text-[22px]">{title}</p>
      <span
        className={`text-3xl font-semibold ${title === "Low Risk"
          ? "text-warning"
          : title === "High Risk"
            ? "text-info"
            : "text-primary"
          }`}
      >
        {number}
      </span>
    </div>
  );
}

export default BoardCard;
