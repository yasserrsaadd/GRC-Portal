"use client";

import { Button } from '@/components/common/button';
import FileDropzone from '@/components/dragDrop/drag-drop-component';
import DataQualityTable from "../_components/DataQualityTable";


export default function GenerralDataQuality() {

    const handleAnalyseControl = () => {};

  return (
    <div className="py-5 ">
        <div className="bg-background border-[#E8E7EA] dark:border-background p-2 border-2 rounded-2xl">
        <div
          className="w-full flex items-center justify-between p-2 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-2">
            <h3 className="font-semibold">Upload FIle</h3>
          </div>
        </div>
        <div className="p-5">
          <FileDropzone />
          <p className='text-xs pt-2'>The file size must not exceed 10 MB and be in xlsx or csv format.</p>
          
      </div>
        <div className="flex justify-end pr-6 pb-2">
      <Button
        onClick={handleAnalyseControl}
        className="bg-primary text-white px-12 pb-2 rounded-lg flex items-center gap-2 transition-colors shadow-sm"
      >
        Analyse Data
      </Button>
    </div>
      </div>

      <div className="my-16 bg-background border-[#E8E7EA] dark:border-background p-2 border-2 rounded-2xl">
                    <DataQualityTable />
 
    </div>
    </div>
  )
}
