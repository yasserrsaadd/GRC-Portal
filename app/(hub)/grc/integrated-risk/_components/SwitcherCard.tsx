"use client";

import Link from "next/link";
import type { FC, ReactNode } from "react";
import { ArrowCircleIcon } from "@/public/assets/ImageSVG";

interface SwitcherCardProps {
  icon: ReactNode;
  title: string;
  path: string;
}

const SwitcherCard: FC<SwitcherCardProps> = ({ icon, title, path }) => {
  return (
    <Link
      href={path}
      className="group relative flex flex-col dark:bg-[#282828] justify-between rounded-xl border border-gray-100 dark:border-none p-6 shadow-xs hover:shadow-md transition-all duration-500 cursor-pointer overflow-hidden"
    >
      <div className="relative flex items-center justify-center w-12 h-12">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="absolute w-12 h-12 rounded-full bg-[#07838F1A] dark:bg-[#07838F33] transition-transform duration-700 ease-in-out origin-center group-hover:scale-[31]" />
        </div>
        <div className="relative z-10 flex items-center justify-center w-12 h-12">
          {icon}
        </div>
      </div>

      <div className="flex items-center justify-between w-full">
        <span className="text-2xl font-semibold text-[#494949] dark:text-white">{title}</span>
        <ArrowCircleIcon size="2.5em" className="text-[#07838f]" />
      </div>
    </Link>
  );
};

export default SwitcherCard;
