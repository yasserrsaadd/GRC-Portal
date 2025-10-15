// app/(admin)/platform-administration/page.tsx
'use client';

import { useState } from 'react';
import ActivityLogs from './_components/ActivityLogs';
import AdminShell from './_components/AdminShell';
import CompanyTable from './_components/CompanyTable';
import ResourceManagement from './_components/ResourceManagement';
import StatCards from './_components/StatCards';
import Tabs from './_components/Tabs';

export default function PlatformAdministrationPage() {
    const [activeTab, setActiveTab] = useState<'management' | 'logs' | 'resources'>('management');

    return (
        <AdminShell title="Platform Administration">
            <StatCards />

            <Tabs onChange={(k) => setActiveTab(k as any)} />

            <div className="-mt-4">
                {activeTab === 'management' && <CompanyTable />}
                {activeTab === 'logs' && <ActivityLogs />}
                {activeTab === 'resources' && <ResourceManagement />}
            </div>
        </AdminShell>
    );
}
