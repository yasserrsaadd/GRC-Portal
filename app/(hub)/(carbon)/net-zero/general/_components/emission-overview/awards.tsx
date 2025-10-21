import React from 'react';
import { MdOutlineFileDownload } from 'react-icons/md';
import Image from 'next/image';
import Card from './Card';
import { awards01, awards02, awards03, awards04, granted } from '@/public/assets';

interface AwardCardProps {
  img: any;
  alt: string;
  title: string;
  description: string;
  isActive?: boolean;
}

const awardsData: AwardCardProps[] = [
  {
    img: awards01,
    alt: 'Bronze Award',
    title: 'Bronze',
    description: 'Green Starter',
    isActive: true,
  },
  {
    img: awards02,
    alt: 'Silver Award',
    title: 'Silver',
    description: 'Eco Innovator',
    isActive: false,
  },
  {
    img: awards03,
    alt: 'Gold Award',
    title: 'Gold',
    description: 'Sustainability Leader',
    isActive: false,
  },
  {
    img: awards04,
    alt: 'Diamond Award',
    title: 'Diamond',
    description: 'Climate Champion',
    isActive: false,
  },
];

const Awards = () => {
  return (
    <Card className="lg:col-span-12 my-4 lg:my-7" cardTitle="Awards" viewAllLink="#">
      <div className="grid md:grid-cols-3 xl:grid-cols-5 gap-4 text-start">
        {awardsData.map((award, index) => (
          <AwardCard key={index} {...award} />
        ))}

        {/* Dots */}
        <div className="rounded-2xl bg-blue-200 shadow-md flex justify-center items-center border-2 border-cyan-600">
          <div className="flex justify-center items-center px-20 py-4 my-auto">
            <span className="w-4 h-4 bg-cyan-700 rounded-full mx-2"></span>
            <span className="w-4 h-4 bg-cyan-700 rounded-full mx-2"></span>
            <span className="w-4 h-4 bg-cyan-700 rounded-full mx-2"></span>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default Awards;


const AwardCard = ({ img, alt, title, description, isActive }: AwardCardProps) => {
  return (
    <div
      className={`rounded-2xl shadow-md ${
        isActive
          ? 'bg-white dark:bg-[#282828] dark:text-white'
          : 'bg-gradient-to-tr from-[#0000003e] to-[#fffefe47]'
      }`}
    >
      <div className="px-4 py-3 flex justify-center relative">
        {isActive && (
          <button className="absolute top-5 right-2 bg-transparent text-[#404B52] hover:bg-transparent hover:text-[#404B52] p-0 justify-self-end text-end">
            <MdOutlineFileDownload className="w-6 h-6 cursor-pointer" />
          </button>
        )}
        <div className="ms-5">
          <Image
            className="max-w-full h-auto justify-self-center"
            src={img}
            width={150}
            height={150}
            alt={alt}
          />
        </div>
      </div>
      <div className="my-3 ms-4">
        {isActive && (
          <p className="flex items-center gap-1">
            You Got This
            <Image className="inline-block" src={granted} alt={'AchievedAlt'} />
          </p>
        )}
        <p className="text-xl font-semibold">{title}</p>
        <p>{description}</p>
      </div>
    </div>
  );
};
