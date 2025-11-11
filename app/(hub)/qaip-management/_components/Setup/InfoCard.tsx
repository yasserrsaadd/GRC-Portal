import { IoMdCheckmarkCircle } from 'react-icons/io';

function InfoCard({ data = [] }: { data: string[] }) {
  return (
    <div className="p-5 border-2 border-border-muted rounded-lg">
      <h3 className="text-center font-semibold text-2xl mb-5 text-primary">What You Get:</h3>
      <ul className="border bg-primary/10 rounded-xl border-none p-4">
        {data.map((item, i) => (
          <li key={i} className="flex gap-2 items-center mb-3 font-semibold">
            <IoMdCheckmarkCircle size={22} color="#359A9B" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default InfoCard;
