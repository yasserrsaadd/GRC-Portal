'use client';

import Requests from '@/lib/api';
import { useEffect, useState } from 'react';
import { Spinner } from "@/components/ui/spinner";
import IncidentsTable from './IncidentsTable';

function Incidents() {
  const [incidentsData, setIncidentsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchIncidentsData() {
      try {
        setLoading(true);
        setError(null);
        const response = await Requests.S3.getIncidents();

        if (!response) {
          throw new Error('Faild to fetch data');
        }

        setIncidentsData(response);
      } catch (error: any) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    fetchIncidentsData();
  }, []);

  if (loading || !incidentsData) return <Spinner />;
  if (error) return <div>Error: {error}</div>;

  return <IncidentsTable incidentsData={incidentsData} />;
}

export default Incidents;
