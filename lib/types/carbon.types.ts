export interface ICarbonChartData {
    location_emissions: Array<{location: string, percent: number, total_emissions: number}>;
    netzero_overview: {
        difference: number;
        effect: string;
        percent: number;
        total_emissions_current_month: number;
        total_emissions_last_month: number;
    };
    scope_emissions: Array<{percent: number, scope: string, total_emissions: number}>;
    sources_breakdown: Array<{asset: string, monthly_emissions: {percent: number, total_emissions: number}, percent: number, total_emissions: number}>;
}
