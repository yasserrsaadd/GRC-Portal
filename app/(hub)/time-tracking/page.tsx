'use client';
import { useState } from 'react';
import ManagerView from './_components/ManagerView';
import MyView from './_components/MyView';

const Page = () => {
  const [isManagerView, setIsManagerView] = useState(false);

  return (
    <div className="p-6">
      {/* Header with title and toggle */}
      <div className="flex items-center justify-between">
        <h1 className="text-xl md:text-3xl font-bold text-primary">Time Tracking</h1>

        <div className="flex items-center gap-3">
          <span
            className={`text-sm whitespace-nowrap font-medium transition-colors ${!isManagerView ? 'text-primary' : 'text-gray-500'}`}
          >
            My View
          </span>
          <button
            onClick={() => setIsManagerView(!isManagerView)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${
              isManagerView ? 'bg-primary' : 'bg-gray-300'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                isManagerView ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
          <span
            className={`whitespace-nowrap text-sm font-medium transition-colors ${isManagerView ? 'text-primary' : 'text-gray-500'}`}
          >
            Manager View
          </span>
        </div>
      </div>

      {/* Conditional rendering of views */}
      {isManagerView ? <ManagerView /> : <MyView />}
    </div>
  );
};

export default Page;
