'use client';

import { AssetsConfig } from '@/components/settings/AssetsConfig';
import AuditLog from '@/components/settings/AuditLog';
import { CompanyConfigForm } from '@/components/settings/CompanyConfigForm';
import { DepartmentsConfig } from '@/components/settings/DepartmentsConfig';
import { EmissionFactorConfig } from '@/components/settings/EmissionFactorConfig';
import PermissionsMatrix from '@/components/settings/PermissionsMatrix';
import RolesOverview from '@/components/settings/RolesOverview';
import { SubsidiariesConfig } from '@/components/settings/SubsidiariesConfig';
import UserAssignments from '@/components/settings/UserAssignments';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useState } from 'react';

export default function SettingsPage() {
  const [roleBasedActiveTab, setRoleBasedActiveTab] = useState('roles-overview');
  const [companyActiveTab, setCompanyActiveTab] = useState('parent');

  const roleBasedSections = [
    { key: 'roles-overview', label: 'Roles Overview', component: <RolesOverview /> },
    { key: 'permissions-matrix', label: 'Permissions Matrix', component: <PermissionsMatrix /> },
    { key: 'user-assignments', label: 'User Assignments', component: <UserAssignments /> },
    { key: 'audit-log', label: 'Audit Log', component: <AuditLog /> },
  ];

  const companySections = [
    {
      key: 'parent',
      label: 'Parent Company',
      component: (
        <>
          <h2 className="sr-only">Parent Company</h2>
          <div>
            <h2 className="text-xl font-medium text-teal-700 mb-2">Configure Your Parent Company</h2>
            <p className="text-sm text-gray-500 mb-6">Set up your main holding company details that will manage subsidiaries</p>
            <CompanyConfigForm />
          </div>
        </>
      ),
    },
    { key: 'subsidiaries', label: 'Subsidiaries', component: <SubsidiariesConfig /> },
  ];

  const activeRoleBasedSection = roleBasedSections.find(({ key }) => key === roleBasedActiveTab);
  const activeCompanySection = companySections.find(({ key }) => key === companyActiveTab);

  const tabs = [
    { value: 'role-based-access', label: 'Role-Based Access Control', content: (
      <div className='mt-8 flex flex-col gap-4'>
        <div className="flex space-x-4 bg-bg-light border-b px-5 py-2 transition-all border border-border-muted rounded-xl">
          {roleBasedSections.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setRoleBasedActiveTab(key)}
              className={`px-4 py-2 border-b-2 font-semibold ${roleBasedActiveTab === key ? 'text-text border-primary' : 'text-primary hover:text-text-muted border-transparent'}`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="p-6 bg-bg-light rounded-xl border border-border-muted">
          {activeRoleBasedSection?.component}
        </div>
      </div>
    ) },
    { value: 'company-settings', label: 'Company Settings', content: (
      <div className='mt-8 flex flex-col gap-4'>
        <div className="flex space-x-4 bg-bg-light border-b px-5 py-2 transition-all border border-border-muted rounded-xl">
          {companySections.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setCompanyActiveTab(key)}
              className={`px-4 py-2 border-b-2 font-semibold ${companyActiveTab === key ? 'text-text border-primary' : 'text-primary hover:text-text-muted border-transparent'}`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="p-6 bg-bg-light rounded-xl border border-border-muted">
          {activeCompanySection?.component}
        </div>
      </div>
    ) },
    { value: 'departments', label: 'Departments', content: <DepartmentsConfig /> },
    { value: 'assets', label: 'Assets', content: <AssetsConfig /> },
    { value: 'emission-factor', label: 'Emission Factor Selection', content: <EmissionFactorConfig /> },
  ];

  return (
    <div className="p-6 bg-bg min-h-screen">
      <Tabs defaultValue="company-settings" className="w-full">
        <div>
          <TabsList className="flex w-full gap-2 p-3 bg-bg-light h-full border-2 border-border-muted rounded-xl">
            {tabs.map((t) => (
              <TabsTrigger
                key={t.value}
                value={t.value}
                className={`flex-1 rounded-lg hover:bg-primary/5 data-[state=active]:bg-primary/10 data-[state=active]:border-l-primary py-2 text-lg font-semibold text-primary border-l-8 transition-all border-transparent`}
              >
                {t.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {tabs.map((t) => (
            <TabsContent key={t.value} value={t.value}>
              {t.value === 'company-settings' || t.value === 'role-based-access' ? t.content : <div className="p-4 bg-bg-light mt-4 rounded-xl border border-border-muted">{t.content}</div>}
            </TabsContent>
          ))}
        </div>
      </Tabs>
    </div>
  );
}
