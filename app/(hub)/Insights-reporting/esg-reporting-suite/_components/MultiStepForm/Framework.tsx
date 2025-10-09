import type { FrameworkProps } from '@/lib/types';


const Framework = ({ framework_requirements }: FrameworkProps) => {
  const hasContent = framework_requirements &&
    (Array.isArray(framework_requirements) ? framework_requirements.length > 0 : true);

  return (
    <div className="mt-4">
      <h2 className="font-bold mb-2">Framework Requirements</h2>
      <div className="bg-[#F8F8F8] dark:bg-[#2c2c2c] text-[#595959] border-border dark:text-white w-full min-h-10 border rounded p-4 flex flex-col gap-8 flex-wrap">
        {hasContent ? framework_requirements : "N/A"}
      </div>
    </div>
  );
};
export default Framework;
