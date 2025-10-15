export type SupplierEstimate = {
id: string;
supplier: string;
region: string;
sector: string;
aiEstimate: number; // tCO2e
confidence: number; // 0-100
};

export type EmissionsEstimatorProps = {
fetchUrl?: string;
initialData?: ReadonlyArray<SupplierEstimate>;
className?: string;
};