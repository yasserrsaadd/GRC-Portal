'use client';

import { memo, useEffect } from 'react';
import RiskHeatmap from './components/RiskHeatmap';
import RiskTable from './components/RiskTable';
import RiskSummaryCards from './components/SummaryCards';
import { useRiskStore } from './store';

const ClientPage = memo(function RiskDashboard() {
  const { risks, getAllRisks, page } = useRiskStore();

  useEffect(() => {
    if (risks.length === 0) {
      getAllRisks(`page=${page}&limit=10`);
    }
  }, [page]);

  return (
    <div className="min-h-screen bg-muted/40 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <RiskSummaryCards
        />

        <div className="rounded-xl bg-background p-6 shadow-sm">
          <RiskHeatmap />
        </div>

        <div className="rounded-xl bg-background p-6 shadow-sm space-y-4">
          <RiskTable />
        </div>
      </div>
    </div>
  );
});

export default ClientPage;
