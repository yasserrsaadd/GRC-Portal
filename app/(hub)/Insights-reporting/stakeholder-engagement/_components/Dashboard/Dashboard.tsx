'use client';
import Requests from '@/lib/api';
import { DashboardInfo } from '@/lib/types/stakeholder.types';
import { useEffect, useState } from 'react';
import { Spinner } from "@/components/ui/spinner";
import DashboardCharts from './DashboardCharts';
import IncidentStatics from './IncidentStatics';
import Statics from './Statics';

function Dashboard() {
  const [info, setInfo] = useState<DashboardInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        setError(null);
        const response = await Requests.S3.getDashboardInfo();

        if (!response) {
          throw new Error('Failed to fetch data');
        }

        setInfo(response);
      } catch (error: any) {
        setError(error.message || 'Failed to fetch data');
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  // Handle loading and error states
  if (loading) return <Spinner />;
  if (error) return <div>Error: {error}</div>;

  return (
    <>
      <Statics data={info!} />
      <DashboardCharts data={info!.monthlyInfo} />
      <IncidentStatics />
    </>
  );
}

export default Dashboard;
