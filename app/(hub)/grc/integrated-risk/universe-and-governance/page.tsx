
"use client"

// import Tabs from '@/components/universe-governance/Tabs';
import React, { useState } from 'react';
import RiskTaxonomy from './_components/RiskTaxonomy/RiskTaxonomy';
import AssessmentMatrix from '../universe-and-governance/_components/AssessmentMatrix/AssessmentMatrix';
import RolesResponsibilities from './_components/RolesResponsibilities/RolesResponsibilities';
import PurposeCharter from '../universe-and-governance/_components/PurposeCharter/PurposeCharter';

const Page = () => {
    const [activeTab, setActiveTab] = useState('purpose');

  const tabs = [
    { id: 'taxonomy', label: 'Risk Taxonomy' },
    { id: 'assessment', label: 'Assessment Matrix' },
    { id: 'roles', label: 'Roles & Responsibilities' },
    { id: 'purpose', label: 'Purpose & Charter' }
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'taxonomy':
        return <RiskTaxonomy />;
      case 'assessment':
        return <AssessmentMatrix />;
      case 'roles':
        return <RolesResponsibilities />;
      case 'purpose':
        return <PurposeCharter />;
      default:
        return null;
    }
  };



  return <>
 
 <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="  overflow-hidden">
          {/* Tabs Navigation */}
          <div className="flex gap-3 p-3 border border-slate-200 rounded-xl bg-white">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 text-center py-3 px-4 rounded-md font-medium transition-all duration-200 border
                  ${
                    activeTab === tab.id
                      ? 'bg-teal-50 text-teal-700 border-l-4 border-teal-600'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          
          <div className="p-6">{renderContent()}</div>
        </div>
      </div>
    </div>
  
  </>;
};

export default Page;


