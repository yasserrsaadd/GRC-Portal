// app/(admin)/platform-administration/page.tsx
'use client';

import AdminShell from './_components/AdminShell';
import StatCards from './_components/StatCards';
import Tabs from './_components/Tabs';

export default function PlatformAdministrationPage() {

    return (
        <AdminShell title="Platform Administration">
            <StatCards />

            <Tabs />

        </AdminShell>
    );
}
