"use client";

import { Button } from '@/components/common/button';
import FileDropzone from '@/components/dragDrop/drag-drop-component';
import { NewAiIcon } from '@/public/assets/ImageSVG';
import { ChartNoAxesCombined, CheckCircle2, Clock5, FileText } from 'lucide-react';
import { useState } from 'react';
import DataAnomaliesList from '../_components/DataAnomaliesList';


const buttons = [
  'What are the most important key insights?',
  'How do we look against our peers?',
  'What should I prioritize today?',
];


const overView = [
  {
    value: '247',
    description: 'Total Anomalies',
    icon: <FileText />,
  },
  {
    value: '189',
    description: 'Resolved',
    icon: <CheckCircle2 />,
  },
  {
    value: '58',
    description: 'Pending',
    icon: <Clock5 />,
  },
  {
    value: '3.3d',
    description: 'Avg Resolution',
    icon: <ChartNoAxesCombined />,
  },
];


export default function GeneralAnomaliesPage() {
  const [aiActive, setAiActive] = useState(false);

  const handleButtonClick = (buttonText: string) => {
    console.log(`Clicked: ${buttonText}`);
  };

  const [chatText, setchatText] = useState('');


  const handleAnalyseControl = () => {};

  return (
    <div className='py-5'>
       <div className="bg-background border-[#E8E7EA] dark:border-gray-500 p-2 border-2 rounded-2xl">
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
      
      {/* Table section */}
      <div className="flex flex-col lg:flex-row justify-between gap-4 relative mt-6">
      <div className="w-full flex-1">
        <div className="flex justify-end mb-4">
          <button
            onClick={() => setAiActive(!aiActive)}
            className="text-text px-3 sm:px-4 py-2 rounded-lg border-2 flex items-center border-primary hover:border-border hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:shadow-sm transition-all"
          >
            <NewAiIcon />
            <span className="text-base sm:text-lg lg:text-xl font-bold ms-2 bg-gradient-to-r from-[#2C5085] via-[#236D8B] to-[#12B6AD] text-transparent bg-clip-text">
              Sustain AI
            </span>
          </button>
        </div>
          
         
          {/*  Cards section */}
            <div className="bg-background border border-border-muted rounded-lg grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-0 sm:divide-x divide-solid divide-border-muted">
              {overView.map((item, index) => (
              <div key={index} className="flex-1 p-3 sm:p-4 flex items-center justify-between">
              <div className="flex flex-col">
              <span className="text-sm sm:text-base text-text">{item.description}</span>
              <span className="text-2xl sm:text-3xl text-text font-semibold">{item.value}</span>
              </div>
              <span
              className={`text-3xl sm:text-4xl ${
                item.description === 'Pending' ? 'text-red-500' : 'text-success'
              }`}
              style={{ marginLeft: '8px' }}
              >
              {item.icon}
              </span>
              </div>
              ))}
            </div>
            <div className="mt-6">
            <DataAnomaliesList />

            </div>
      </div>

      <div
        className={`overflow-x-hidden overflow-y-auto bg-bg-1 text-text border border-border-muted rounded-lg transition-all duration-500 ease-in-out ${
          aiActive
            ? 'w-full lg:w-[390px] p-4 fixed lg:relative inset-0 lg:inset-auto z-50 lg:z-auto h-screen lg:h-auto opacity-100 translate-x-0'
            : 'w-0 p-0 fixed lg:relative right-0 lg:right-auto z-50 lg:z-auto h-screen lg:h-auto opacity-0 translate-x-full lg:translate-x-0 pointer-events-none border-0'
        }`}
      >
        <div className="flex items-center justify-between pb-2">
          <h1 className="flex items-center text-lg font-bold">
            <NewAiIcon />
            <span className="text-lg sm:text-xl font-bold ms-2 bg-gradient-to-r from-[#2C5085] via-[#236D8B] to-[#12B6AD] text-transparent bg-clip-text">
              Sustain AI
            </span>
          </h1>
          <button
            onClick={() => setAiActive(!aiActive)}
            className="h-8 w-8 flex items-center justify-center bg-bg-3 rounded-xl hover:bg-bg-4 transition-colors"
          >
            <span className="text-lg font-bold">×</span>
          </button>
        </div>

        <div className="p-3 sm:p-4 bg-bg-3 rounded-xl my-3">
          <h4 className="font-bold mb-2 text-sm sm:text-base">Priority Recommendation</h4>
          <span className="text-xs sm:text-sm">
            
              Start with high-severity outliers in Scope 2 emissions - 3 records exceed baselines by 250%+
            
          </span>
        </div>
        <b className="text-sm sm:text-base">Quick Actions</b>
        <div className="flex flex-col gap-3 mt-3">
          {buttons.map((buttonText, index) => (
            <button
              key={index}
              onClick={() => handleButtonClick(buttonText)}
              className="bg-bg-1 text-text border-2 border-border-muted rounded-lg p-3 sm:p-4 text-left text-sm sm:text-base font-medium hover:bg-bg-4 hover:border-border hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:shadow-sm transition-all duration-200"
            >
              {buttonText}
            </button>
          ))}
        </div>

        <div className="bg-bg-3 w-full rounded-xl mt-6 lg:mt-[30%] relative border border-border-muted">
          <textarea
            onChange={(e) => setchatText(e.target.value)}
            className="bg-transparent w-full rounded-xl border-none outline-none p-2 text-sm sm:text-base resize-none"
            rows={4}
            placeholder="Ask me anything..."
          />
         
        </div>
      </div>
    </div>
    </div>
  )
}
