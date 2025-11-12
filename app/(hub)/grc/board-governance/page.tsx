'use client';
import { useState } from 'react';
import AdminView from './_components/AdminView/AdminView';
import DirectorView from './_components/DirectorView/DirectorView';

const Page = () => {
  const [activeTab, setActiveTab] = useState('admin');

  return (
    <div className="mt-5 p-5 h-full">
      <div className="flex items-center justify-between md:justify-start gap-20 mb-6">
        <h2 className="text-primary text-xl md:text-3xl font-bold">Board Governance</h2>

        <div className="flex gap-1 bg-bg-light border-border border p-1 rounded-full">
          <button
            onClick={() => setActiveTab('admin')}
            className={`px-6 py-2 rounded-full transition-all ${
              activeTab === 'admin'
                ? 'bg-primary text-white z-10 scale-100'
                : 'bg-transparent text-gray-600 dark:text-white'
            }`}
          >
            Admin View
          </button>
          <button
            onClick={() => setActiveTab('director')}
            className={`px-6 py-2 rounded-full transition-all ${
              activeTab === 'director'
                ? 'bg-primary text-white z-10 scale-100'
                : 'bg-transparent text-gray-600 dark:text-white'
            }`}
          >
            Director View
          </button>
        </div>
      </div>

      {activeTab === 'admin' ? <AdminView /> : <DirectorView />}
    </div>
  );
};

export default Page;
