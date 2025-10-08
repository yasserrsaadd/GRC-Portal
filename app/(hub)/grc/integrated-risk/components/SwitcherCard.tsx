
"use client";
import Link from "next/link";
import type { FC, ReactNode } from "react";
import { ArrowCircleIcon } from "@/public/assets/ImageSVG";

interface SwitcherCardProps {
  icon: ReactNode;
  title: string;
  path: string
}

const SwitcherCard: FC<SwitcherCardProps> = ({ icon, title, path }) => {
  return (
    <Link
    href={path}
      className="flex items-center justify-between rounded-xl border border-default bg-color-page p-4 shadow-sm hover:shadow-md transition cursor-pointer"
    >

      <div className="flex flex-col gap-3 size-full">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-color-page text-color-primary">
          {icon}
        </div>
    <div className="flex items-center justify-between size-full">
        <span className="text-3xl font-medium text-color-primary">{title}</span>
        <ArrowCircleIcon size="2.5em" className="text-color-primary"/>
    </div>
      </div>


    </Link>
  );
};

export default SwitcherCard;
