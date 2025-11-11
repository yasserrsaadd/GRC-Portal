'use client';
import { useState } from 'react';
import ManagerView from './_components/ManagerView';
import MyView from './_components/MyView';
import SuperAdminView from './_components/SuperAdminView';

type ViewType = 'my' | 'manager' | 'superadmin';

const Page = () => {
  const [activeView, setActiveView] = useState<ViewType>('my');

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl md:text-3xl font-bold text-primary">Time Tracking</h1>

        <div className="flex items-center gap-2 p-1">
          <button
            onClick={() => setActiveView('my')}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-all border border-border ${
              activeView === 'my'
                ? 'bg-primary text-white shadow-sm'
                : 'bg-bg-light text-text-muted'
            }`}
          >
            My View
          </button>
          <button
            onClick={() => setActiveView('manager')}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-all border border-border ${
              activeView === 'manager'
                ? 'bg-primary text-white shadow-sm'
                : 'bg-bg-light text-text-muted'
            }`}
          >
            Manager View
          </button>
          <button
            onClick={() => setActiveView('superadmin')}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-all border border-border ${
              activeView === 'superadmin'
                ? 'bg-primary text-white shadow-sm'
                : 'bg-bg-light text-text-muted'
            }`}
          >
            Super Admin
          </button>
        </div>
      </div>

      {/* Tabs */}
      {activeView === 'my' && <MyView />}
      {activeView === 'manager' && <ManagerView />}
      {activeView === 'superadmin' && <SuperAdminView />}
    </div>
  );
};

export default Page;
