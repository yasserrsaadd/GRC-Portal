"use client"

export default function TopTopics({ GetDynamicData }) {
  return (
    <div className="col-span-2">
      <h1 className="text-start font-bold text-base">Top Topics</h1>
      <div>
        {GetDynamicData?.top_5_topics?.map((item, idx) => (
          <p className="flex items-center text-base font-bold" key={idx}>
            {`${idx + 1} - ${item}`}
          </p>
        ))}
      </div>
    </div>
  );
}