'use client';

import React, { useState } from 'react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { CompanyConfigForm } from '@/components/settings/CompanyConfigForm';
import { SubsidiariesConfig } from '@/components/settings/SubsidiariesConfig';
import { DepartmentsConfig } from '@/components/settings/DepartmentsConfig';
import { AssetsConfig } from '@/components/settings/AssetsConfig';
import { EmissionFactorConfig } from '@/components/settings/EmissionFactorConfig';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('parent');
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="flex items-center mb-6">
        <h1 className="text-xl font-bold text-cyan-700">Configurations</h1>
        <div className="ml-auto flex items-center space-x-2">
          <a href="/" className="text-sm text-gray-500 hover:text-gray-700">Home</a>
          <span className="text-gray-400">/</span>
          <a href="/settings" className="text-sm text-gray-500 hover:text-gray-700">Settings</a>
          <span className="text-gray-400">/</span>
          <span className="text-sm text-teal-600">Edit Option</span>
        </div>
      </div>
      
      <Tabs defaultValue="company-settings" className="w-full">
        <div className="bg-white rounded-lg border overflow-hidden shadow-sm">
          <TabsList className="flex w-full p-0 bg-white border-b">
            <TabsTrigger 
              value="role-based-access" 
              className="flex-1 py-3 rounded-none border-r text-gray-600 hover:bg-gray-50"
            >
              Role-Based Access Control
            </TabsTrigger>
            <TabsTrigger 
              value="company-settings" 
              className="flex-1 py-3 rounded-none border-r text-gray-600 hover:bg-gray-50 data-[state=active]:border-b-2 data-[state=active]:border-b-teal-600 data-[state=active]:text-teal-600"
            >
              Company Settings
            </TabsTrigger>
            <TabsTrigger 
              value="departments" 
              className="flex-1 py-3 rounded-none border-r text-gray-600 hover:bg-gray-50"
            >
              Departments
            </TabsTrigger>
            <TabsTrigger 
              value="assets" 
              className="flex-1 py-3 rounded-none border-r text-gray-600 hover:bg-gray-50"
            >
              Assets
            </TabsTrigger>
            <TabsTrigger 
              value="emission-factor" 
              className="flex-1 py-3 rounded-none text-gray-600 hover:bg-gray-50"
            >
              Emission Factor Selection
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="role-based-access" className="p-4">
            <div>Role-Based Access Control Content</div>
          </TabsContent>
          
          <TabsContent value="company-settings" className="p-0">
            <div className="flex space-x-4 border-b px-6 py-3">
              <button 
                onClick={() => setActiveTab('parent')}
                className={`px-4 py-2 ${activeTab === 'parent' ? 'text-teal-600 border-b-2 border-teal-600 font-medium' : 'text-gray-500 hover:text-gray-700'}`}
              >
                Parent Company
              </button>
              <button 
                onClick={() => setActiveTab('subsidiaries')}
                className={`px-4 py-2 ${activeTab === 'subsidiaries' ? 'text-teal-600 border-b-2 border-teal-600 font-medium' : 'text-gray-500 hover:text-gray-700'}`}
              >
                Subsidiaries
              </button>
            </div>
            
            <div className="p-6">
              {activeTab === 'parent' ? (
                <div>
                  <h2 className="text-xl font-medium text-teal-700 mb-2">Configure Your Parent Company</h2>
                  <p className="text-sm text-gray-500 mb-6">Set up your main holding company details that will manage subsidiaries</p>
                  
                  {/* Company configuration form */}
                  <CompanyConfigForm />
                </div>
              ) : (
                <SubsidiariesConfig />
              )}
            </div>
          </TabsContent>
          
          <TabsContent value="departments" className="p-0">
            <DepartmentsConfig />
          </TabsContent>
          
          <TabsContent value="assets" className="p-0">
            <AssetsConfig />
          </TabsContent>
          
          <TabsContent value="emission-factor" className="p-0">
            <EmissionFactorConfig />
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
