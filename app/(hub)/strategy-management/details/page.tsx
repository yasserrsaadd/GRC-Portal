import { Suspense } from 'react';
import { StrategyContextProvider } from '../context';
import InitiativeDetailsPage from './initiative-details-page';

export default function DetailsPage() {
  return (
    <StrategyContextProvider>
      <Suspense fallback={<div className="flex items-center justify-center h-full">Loading...</div>}>
        <InitiativeDetailsPage />
      </Suspense>
    </StrategyContextProvider>
  )
}
