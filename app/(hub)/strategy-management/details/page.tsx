import { Suspense } from 'react';
import { StratigyContextProvider } from '../context';
import InitiativeDetailsPage from './initiative-details-page';

export default function DetailsPage() {
  return (
    <StratigyContextProvider>
      <Suspense fallback={<div className="flex items-center justify-center h-full">Loading...</div>}>
        <InitiativeDetailsPage />
      </Suspense>
    </StratigyContextProvider>
  )
}
