import Link from 'next/link';
import type { FC, ReactNode } from 'react';
import { getIcon, type IconKey } from '@/data/sustinableSupplyChainiconMap';

interface FrameWork {
  // icon is optional and can be a ReactNode or undefined
  icon?: ReactNode;
  title: string;
  description: string;
  categories: number;
  questions: number;
  time: string;
  compliance?: {
    deadline: string;
  } | null;
  link: string;
  iconKey?: string;
}

interface FrameWorkCardProps {
  framework: FrameWork;
}

const FrameWorkCard: FC<FrameWorkCardProps> = ({ framework }) => {
  return (
    <Link
      href={framework.link}
      className="rounded-3xl w-full border-2 p-6 transition-all"
    >
      <div className="flex bg-inset justify-center items-center w-16 h-16 rounded-full mb-4">
        {getIcon(framework.iconKey as IconKey)}
      </div>
      <h2 className="text-[32px] max-md:text-start font-semibold">
        {framework.title}
      </h2>
      <p className="text-text-muted max-md:text-start text-lg mt-1">
        {framework.description}
      </p>
      <div className="flex max-md:flex-col justify-between mt-4 border-2 p-4 rounded-lg">
        <div>
          <div className=" mb-2">
            <strong>Categories:</strong> {framework.categories}
          </div>
          <div className=" mb-2">
            <strong>Questions:</strong> {framework.questions}
          </div>
          <div className=" mb-2">
            <strong>Estimated Time:</strong> {framework.time}
          </div>
        </div>
      </div>
      {framework.compliance && framework.compliance.deadline && (
        <div className="mt-3 p-2 rounded-lg">
          <strong>Compliance Deadline:</strong>{" "}
          {framework.compliance.deadline}
        </div>
      )}
    </Link>
  );
};

export default FrameWorkCard