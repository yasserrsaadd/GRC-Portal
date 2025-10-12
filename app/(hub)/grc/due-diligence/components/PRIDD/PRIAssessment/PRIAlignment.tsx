import { PRIALIGNMENT } from '@/data/DueDiligence';
import { IoMdCheckmarkCircle } from 'react-icons/io';

function PRIAlignment() {
  return (
    <div className="mt-4 text-start">
      <h5 className="font-bold text-[22px]">PRI Principle Alignment</h5>

      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
        {PRIALIGNMENT.map((card) => (
          <div key={card.id} className="border-2 border-accent p-4 rounded-lg">
            <p className="text-[#494949] dark:text-white text-[20px] font-semibold">{card.title}</p>

            <ul className="mt-2">
              {card.items.map((item, i) => (
                <li key={i} className="flex gap-1.5 items-center text-[18px]">
                  <span className="p-1">
                    <IoMdCheckmarkCircle size={20} className='text-accent'/>
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PRIAlignment;
