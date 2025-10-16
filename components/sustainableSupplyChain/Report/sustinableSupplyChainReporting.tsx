'use client'
import { useState } from 'react';
import { HiMiniSquares2X2 } from 'react-icons/hi2';
import { MdOutlineAnalytics } from 'react-icons/md';
import AssessmentManagement from '../main/assessmentManagement';
import ReportsAndAnalytics from './reportsAndAnalytics';

const SustinableSupplyChainReporting = () => {
    const [activeTab, setActiveTab] = useState("Dashboard");
    return (
      <div>
        <div className="flex rounded-xl p-3 mb-5 justify-between items-center">
          <button
            className={`flex justify-center w-full gap-3 font-semibold`}
            onClick={() => setActiveTab("Dashboard")}
          >
            <HiMiniSquares2X2  />
            Dashboard
          </button>
          <div
            className="h-10 w-1"
          />
          <button
            className={`flex justify-center w-full gap-3 font-semibold`}
            onClick={() => setActiveTab("Reports")}
          >
           <MdOutlineAnalytics />
            Reports & Analytics
          </button>
        </div>
  
        {activeTab === "Dashboard" ? (
          <AssessmentManagement />
        ) : (
          <ReportsAndAnalytics />
        )}
      </div>
    );
}

export default SustinableSupplyChainReporting