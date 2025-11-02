'use client';
import { useEffect, useState } from 'react';
import type { Interaction } from '@/lib/types/stakeholder.types';
import Loading from '../common/loading';
import InteractionsTable from './InteractionsTable';

// API client using environment variables
const API_URL = process.env.NEXT_PUBLIC_S3_URL;
const AUTH_TOKEN = process.env.NEXT_PUBLIC_TOKEN;

function Interactions() {
  const [interactionsData, setInteractionsData] = useState<Interaction[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  //fetch interactions data
  useEffect(() => {
    async function fetchInteractions() {
      try {
        const response = await fetch(`${API_URL}/stakeholder-interactions`, {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${AUTH_TOKEN}`,
          },
        });

        if (!response.ok) {
          throw new Error('Failed to fetch data');
        }
        const data = await response.json();
        setInteractionsData(data);
        
      } catch (error: any) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    fetchInteractions();
  }, []);

  if (loading || !interactionsData) return <Loading />;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <InteractionsTable interactionsData={interactionsData} />
    </div>
  );
}

export default Interactions;
