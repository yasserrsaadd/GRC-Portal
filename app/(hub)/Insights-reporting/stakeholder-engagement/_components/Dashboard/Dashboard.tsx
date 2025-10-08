// import DashboardCharts from './DashboardCharts';
// import IncidentStatics from './IncidentStatics';
// import Statics from './Statics';

// // API client using environment variables
// const API_URL = process.env.NEXT_PUBLIC_S3_URL;
// const AUTH_TOKEN = process.env.NEXT_PUBLIC_TOKEN;

// async function Dashboard() {
//   const response = await fetch(`${API_URL}/stakeholder-interactions/info`, {
//     headers: {
//       'Content-Type': 'application/json',
//       Authorization: `Bearer ${AUTH_TOKEN}`,
//     },
//   });

//   if (!response.ok) {
//     throw new Error('Faild to fetch data');
//   }
//   const info = await response.json();

//   return (
//     <>
//       <Statics data={info} />
//       <DashboardCharts data={info.monthlyInfo} />
//       <IncidentStatics />
//     </>
//   );
// }

// export default Dashboard;

'use client';

import { DashboardInfo } from '@/lib/types/stakeholder.types';
import { useEffect, useState } from 'react';
import Loading from '../common/loading';
import DashboardCharts from './DashboardCharts';
import IncidentStatics from './IncidentStatics';
import Statics from './Statics';

// API client using environment variables
const API_URL = process.env.NEXT_PUBLIC_S3_URL;
const AUTH_TOKEN = process.env.NEXT_PUBLIC_TOKEN;

function Dashboard() {
  const [info, setInfo] = useState<DashboardInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch(`${API_URL}/stakeholder-interactions/info`, {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${AUTH_TOKEN}`,
          },
        });

        if (!response.ok) {
          throw new Error('Failed to fetch data');
        }
        const data = await response.json();
        setInfo(data);
      } catch (error: any) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  // Handle loading and error states
  if (loading || !info) return <Loading />;
  if (error) return <div>Error: {error}</div>;

  return (
    <>
      <Statics data={info} />
      <DashboardCharts data={info.monthlyInfo} />
      <IncidentStatics />
    </>
  );
}

export default Dashboard;
