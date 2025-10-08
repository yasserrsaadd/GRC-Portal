import { useEffect, useState } from 'react';
import Loading from '../common/loading';
import IncidentsTable from './IncidentsTable';

// API client using environment variables
const API_URL = process.env.NEXT_PUBLIC_S3_URL;
const AUTH_TOKEN = process.env.NEXT_PUBLIC_TOKEN;

function Incidents() {
  const [incidentsData, setIncidentsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchIncidentsData() {
      try {
        const response = await fetch(`${API_URL}/stakeholder-interactions/incidents`, {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${AUTH_TOKEN}`,
          },
        });

        if (!response.ok) {
          throw new Error('Faild to fetch data');
        }
        const data = await response.json();
        setIncidentsData(data);
      } catch (error) {
        setError(error);
      } finally {
        setLoading(false);
      }
    }

    fetchIncidentsData();
  }, []);

  if (loading) return <Loading />;
  if (error) return <div>Error: {error}</div>;

  return <IncidentsTable incidentsData={incidentsData} />;
}

export default Incidents;
