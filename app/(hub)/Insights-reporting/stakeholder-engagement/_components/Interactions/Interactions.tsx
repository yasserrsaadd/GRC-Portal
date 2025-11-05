'use client';

import Requests from '@/lib/api';
import type { Interaction } from '@/lib/types/stakeholder.types';
import { useEffect, useState } from 'react';
import { Spinner } from "@/components/ui/spinner";
import InteractionsTable from './InteractionsTable';

function Interactions() {
  const [interactionsData, setInteractionsData] = useState<Interaction[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  //fetch interactions data
  useEffect(() => {
    async function fetchInteractions() {
      try {
        setLoading(true);
        setError(null);
        const response = await Requests.S3.getInteractions();

        if (!response) {
          throw new Error('Failed to fetch data');
        }

        setInteractionsData(response);
      } catch (error: any) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    fetchInteractions();
  }, []);

  if (loading || !interactionsData) return <Spinner />;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <InteractionsTable interactionsData={interactionsData} />
    </div>
  );
}

export default Interactions;
