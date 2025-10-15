import Link from 'next/link';
import { FaArrowLeft } from 'react-icons/fa';

function DDPageTitle({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-5">
      <Link
        className="block border-2 border-subtle px-4 py-2 rounded-md hover:text-accent/70 transition-all duration-300 text-accent"
        href="/grc/due-diligence"
      >
        <FaArrowLeft size={20}/>
      </Link>
      <h1 className="text-accent font-bold text-2xl">{title}</h1>
    </div>
  );
}

export default DDPageTitle;