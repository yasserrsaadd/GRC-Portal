"use client";

import AiCardList from "@/components/dataFoundation/dataCollection/AiDriven";
import FileDropzone from '@/components/dragDrop/drag-drop-component';


export default function AIDrivenPage() {
  return (
    <div>
       <div className="bg-background border-[#E8E7EA] dark:border-background p-2 border-2 rounded-2xl">
        <div
          className="w-full flex items-center justify-between p-2 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-2">
            <h3 className="font-semibold">AI-Powered Extraction</h3>
            <span className="px-2 py-1 text-xs border border-primary text-primary rounded-md">Beta</span>
          </div>
          <span className="text-primary font-medium">Advanced Mode</span>
        </div>
        <div className="p-5">
          <FileDropzone />
          <p className='text-xs pt-2'>The file size must not exceed 25 MB and be in xlsx or csv format.</p>
          
      </div>
        <div className="flex justify-end pr-6 pb-2">
      
    </div>
      </div>
      <div className="mt-8 bg-background border-[#E8E7EA] dark:border-background p-2 border-2 rounded-2xl">
      <AiCardList />

      </div>
    </div>
  )
}
