"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import CollectView from "@/app/(hub)/(carbon)/net-zero/general/CollectView";

const queryClient = new QueryClient();

export default function CollectPage() {
  return (
    <QueryClientProvider client={queryClient}>

            <main className="p-4 sm:p-6 lg:p-8">
                <h1 className="text-2xl font-bold mb-6 text-color-primary">Emissions Calculation</h1>
                <CollectView />
            </main>
    </QueryClientProvider>
  );
}
