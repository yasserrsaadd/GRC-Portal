import { BsStars } from 'react-icons/bs';

function Guide({ title = 'Quick Setup Assistant' }) {
  return (
    <div className="flex items-center gap-3 bg-gradient-to-r from-[#2C5A8C] via-[#1C889C] to-[#13B1A8] p-6 text-white rounded-md">
      <BsStars size={24} />
      <h2 className="font-semibold text-xl">{title}</h2>
    </div>
  );
}

export default Guide;
