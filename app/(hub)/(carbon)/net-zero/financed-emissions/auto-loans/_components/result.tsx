'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface ResultProps {
    data?: any;
}

export default function Result({ data }: ResultProps) {
    // Extract data from props or use defaults
    const totalEmissions = data?.totalFinancedEmissions || 0;
    const emissionIntensity = data?.emissionIntensity || 0.0;
    const coverageRate = data?.coverageRate || 0;
    const dataQuality = data?.weightedAvgDataQuality || 0.0;

    const vehicleCategories = data?.groupResults ?? [];

    const dataQualityLegend = [
        { score: 1, label: "Actual data", color: "bg-success" },
        { score: 2, label: "Specific factors", color: "bg-info" },
        { score: 3, label: "Average factors", color: "bg-warning" },
        { score: 4, label: "Proxy data", color: "bg-[#FF8C00]" },
        { score: 5, label: "Estimates", color: "bg-danger" }
    ];

    return (
        <div className="w-full space-y-6 bg-primary/10 p-4 rounded-2xl">
            {/* Header */}
            <div className="bg-muted/50 p-6 rounded-lg">
                <h1 className="text-2xl font-bold text-foreground">PCAF Portfolio Emissions Results</h1>
            </div>

            {/* Top Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card className="bg-background">
                    <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Total <span className="bg-warning text-warning-foreground px-1 py-0.5 rounded">Financed</span> Emissions
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-col">
                            <span className="text-3xl font-bold text-primary">{totalEmissions.toFixed(2)}</span>
                            <span className="text-xs text-muted-foreground">tCO₂e/year</span>
                        </div>
                    </CardContent>
                </Card>

                <Card className="bg-background">
                    <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Emission Intensity
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-col">
                            <span className="text-3xl font-bold text-primary">{emissionIntensity.toFixed(1)}</span>
                            <span className="text-xs text-muted-foreground">tCO₂e/$M loaned</span>
                        </div>
                    </CardContent>
                </Card>

                <Card className="bg-background">
                    <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Coverage Rate
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-col">
                            <span className="text-3xl font-bold text-primary">{coverageRate.toFixed(1)}%</span>
                            <span className="text-xs text-muted-foreground">% of portfolio</span>
                        </div>
                    </CardContent>
                </Card>

                <Card className="bg-background">
                    <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Weighted Avg Data Quality
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-col">
                            <span className="text-3xl font-bold text-primary">{dataQuality.toFixed(1)}</span>
                            <span className="text-xs text-muted-foreground">PCAF Score (1-5)</span>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Emissions Breakdown Table */}
            <Card className="bg-background">
                <CardHeader>
                    <CardTitle className="text-xl font-bold">Emissions Breakdown by Vehicle Category</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-border">
                                    <th className="text-left py-3 px-4 font-semibold text-sm text-foreground">Vehicle Category</th>
                                    <th className="text-left py-3 px-4 font-semibold text-sm text-foreground">Number of Loans</th>
                                    <th className="text-left py-3 px-4 font-semibold text-sm text-foreground">Outstanding ($M)</th>
                                    <th className="text-left py-3 px-4 font-semibold text-sm text-foreground">
                                        <span className="bg-warning text-warning-foreground px-1 py-0.5 rounded">Financed</span> Emissions (tCO₂e)
                                    </th>
                                    <th className="text-left py-3 px-4 font-semibold text-sm text-foreground">% of Total</th>
                                    <th className="text-left py-3 px-4 font-semibold text-sm text-foreground">Data Quality</th>
                                </tr>
                            </thead>
                            <tbody>
                                {vehicleCategories?.map((row, index) => (
                                    <tr key={index} className="border-b border-border">
                                        <td className="py-3 px-4">{row.groupName || "-"}</td>
                                        <td className="py-3 px-4">{row.loanCount}</td>
                                        <td className="py-3 px-4">${row.outstandingAmount?.toFixed(1)}M</td>
                                        <td className="py-3 px-4">{row.totalEmissions?.toFixed(2)}</td>
                                        <td className="py-3 px-4">{((row.totalEmissions / totalEmissions) * 100).toFixed(1)}%</td>
                                        <td className="py-3 px-4">
                                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${row.dataQualityScore <= 1.5 ? 'bg-success/10 text-success' :
                                                row.dataQualityScore <= 2.5 ? 'bg-info/10 text-info' :
                                                    row.dataQualityScore <= 3.5 ? 'bg-warning/10 text-warning' :
                                                        row.dataQualityScore <= 4.5 ? 'bg-[#FF8C00]/10 text-[#FF8C00]' :
                                                            'bg-danger/10 text-danger'
                                                }`}>
                                                Score {row.dataQualityScore}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Data Quality Legend */}
                    <div className="mt-6 p-4 bg-muted/30 rounded-lg">
                        <p className="font-semibold text-sm mb-3 text-foreground">Data Quality Scores:</p>
                        <div className="flex flex-wrap gap-4">
                            {dataQualityLegend.map((item) => (
                                <div key={item.score} className="flex items-center gap-2">
                                    <div className={`w-4 h-4 rounded ${item.color}`} />
                                    <span className="text-sm text-muted-foreground">
                                        {item.score} - {item.label}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Export Buttons */}
            {/* <div className="flex gap-4 justify-center">
                <Button variant="outline" className="gap-2">
                    <FileSpreadsheet className="w-4 h-4" />
                    Export to Excel
                </Button>
                <Button variant="outline" className="gap-2">
                    <FileDown className="w-4 h-4" />
                    Export PDF Report
                </Button>
            </div> */}
        </div>
    );
}