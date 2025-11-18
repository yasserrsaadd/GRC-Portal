import Link from "next/link";


const Card = ({ cardTitle, cardTitleLink,viewAllLink, className, children }: { cardTitle: string; cardTitleLink?: string; viewAllLink?: string; className?: string; children: React.ReactNode; }) => {
  return (
    <div className={`p-3 ${className}`}>
      <div className="flex justify-between px-1 -mt-10 ">
        <h2 className="font-bold text-md">{cardTitle}</h2>
        {viewAllLink && <Link href={viewAllLink} className="text-link hover:text-link/80 underline">
         {cardTitleLink? cardTitleLink:'View All'}
        </Link>}
      </div>
      <div className={`pt-4`}>{children}</div>
    </div>
  );
};

export default Card;
