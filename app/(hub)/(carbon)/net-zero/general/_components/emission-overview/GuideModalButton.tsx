'use client';
import { TbMessage2Question } from 'react-icons/tb';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

export default function GuideModalButton({
  buttonText,
  children,
}: {
  buttonText: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <Dialog>
        <DialogTrigger className="bg-[#07838F1A] font-bold px-6 py-2 rounded-full flex items-center gap-3 hover:bg-[#07848f44] transition-all group">
          <span className="flex items-center gap-2 text-transparent bg-clip-text bg-gradient-to-r from-[#2C5A8C] via-[#1C889C] to-[#13B1A8] group-hover:text-[#2C5A8C] transition-all">
            <TbMessage2Question size={22} color="#2C5A8C" />
            {buttonText}
          </span>
        </DialogTrigger>
        <DialogContent className="bg-white max-w-[1200px] dark:bg-[#282828] dark:text-gray-300 max-md:max-w-[90%]">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold mb-4">Emission Overview Guide</DialogTitle>
          </DialogHeader>
          {children}
        </DialogContent>
      </Dialog>
    </>
  );
}
