
"use client";
import { FC, ReactNode } from "react";
import { ArrowCircleIcon } from "@/public/assets/ImageSVG";
import { useRouter } from "next/navigation";

interface SwitcherCardProps {
  icon: ReactNode;
  title: string;
  path: string
}

const SwitcherCard: FC<SwitcherCardProps> = ({ icon, title, path }) => {

  const {push} = useRouter();

  return (
    <div
      onClick={() => push(`/hub/green-shield/financial/grc-risk-management/main/${path}`)}
      className="flex items-center justify-between rounded-xl border border-brand-600 bg-white p-4 shadow-sm hover:shadow-md transition cursor-pointer"
    >

      <div className="flex flex-col gap-3 size-full">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-50 text-brand-600">
          {icon}
        </div>
    <div className="flex items-center justify-between size-full">
        <span className="text-3xl font-medium text-gray-600">{title}</span>
        <ArrowCircleIcon size="2.5em" className="text-brand-600"/>
    </div>
      </div>


    </div>
  );
};

export default SwitcherCard;
