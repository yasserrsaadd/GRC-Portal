"use client";
import type * as React from "react";
import type { TabValue } from "../TabsBar";

export function GuideContent({ tab }: { tab: TabValue }) {
    if (tab === "add") return <AddSupplierGuide />;
    if (tab === "info") return <SuppliersInfoGuide />;
    return <EstimatorGuide />;
}

/** ===================== Add Supplier ===================== */
function SectionTitle({ children }: { children: React.ReactNode }) {
    return <h2 className="mt-8 text-xl font-semibold text-zinc-900">{children}</h2>;
}

function MutedP({ children, className = "" }: { children: React.ReactNode; className?: string }) {
    return <p className={`text-zinc-600 leading-6 ${className}`}>{children}</p>;
}

function KeyTable({
    rows,
}: {
    rows: { feature: string; description: string }[];
}) {
    return (
        <div className="mt-4 overflow-hidden rounded-lg border border-zinc-200 bg-white">
            <table className="w-full border-collapse text-sm">
                <thead className="bg-zinc-100">
                    <tr className="text-zinc-800">
                        <th className="w-[28%] px-3 py-2 text-left font-semibold">Feature</th>
                        <th className="px-3 py-2 text-left font-semibold">Description</th>
                    </tr>
                </thead>
                <tbody>
                    {rows.map((r, i) => (
                        <tr key={i} className="border-t border-zinc-200 align-top">
                            <td className="px-3 py-2 font-medium text-zinc-800">{r.feature}</td>
                            <td className="px-3 py-2 text-zinc-700">{r.description}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

function FieldsTable({
    rows,
}: {
    rows: { field: string; description: string }[];
}) {
    return (
        <div className="mt-3 overflow-hidden rounded-lg border border-zinc-200 bg-white">
            <table className="w-full border-collapse text-sm">
                <thead className="bg-zinc-100">
                    <tr className="text-zinc-800">
                        <th className="w-[28%] px-3 py-2 text-left font-semibold">Field Name</th>
                        <th className="px-3 py-2 text-left font-semibold">Description</th>
                    </tr>
                </thead>
                <tbody>
                    {rows.map((r, i) => (
                        <tr key={i} className="border-t border-zinc-200 align-top">
                            <td className="px-3 py-2 font-medium text-zinc-800">{r.field}</td>
                            <td className="px-3 py-2 text-zinc-700">{r.description}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

/** ===================== Suppliers Add ===================== */
function AddSupplierGuide() {
    return (
        <div className="rounded-2xl bg-zinc-50 p-5 sm:p-6">
            {/* Header */}
            <h1 className="text-2xl font-bold text-zinc-900">Scope 3 Connect User Guide</h1>

            {/* Primary Purpose */}
            <div className="mt-3">
                <h2 className="text-lg font-semibold text-zinc-900">Primary Purpose</h2>
                <MutedP className="mt-1">
                    Centralize supplier engagement and AI-powered emissions estimation for comprehensive
                    Scope 3 emissions reporting and strategic decision-making.
                </MutedP>
            </div>

            {/* Key Functional Overview */}
            <SectionTitle>Key Functional Overview</SectionTitle>
            <KeyTable
                rows={[
                    {
                        feature: "Add Supplier",
                        description:
                            "Input supplier info manually, including contact details, sector, region, and annual spend.",
                    },
                    {
                        feature: "Suppliers Information",
                        description:
                            "Displays all suppliers with emissions data (actual + AI estimates) and engagement status.",
                    },
                    {
                        feature: "Data Request System",
                        description:
                            "Automated supplier portal URL generation for emissions data collection.",
                    },
                    {
                        feature: "AI Emissions Estimator",
                        description:
                            "Generates emissions estimates using industry factors, regional grids, and spend data.",
                    },
                    {
                        feature: "Scope 3 Insights",
                        description:
                            "Advanced analytics dashboard with category breakdowns, priority suppliers, and actionable recommendations.",
                    },
                ]}
            />

            {/* Add Supplier */}
            <SectionTitle>Add Supplier</SectionTitle>
            <MutedP className="mt-2">
                Navigate to the <span className="font-semibold">&quot;Add Supplier&quot;</span> tab at the
                top of the screen.
            </MutedP>

            <FieldsTable
                rows={[
                    { field: "Name", description: "Full name of the supplier or company." },
                    {
                        field: "Contact",
                        description: "Supplier's email (used for data request automation).",
                    },
                    {
                        field: "Supplies Category",
                        description: "Type of goods/services (e.g., Purchased Goods, Transportation).",
                    },
                    {
                        field: "Region",
                        description:
                            "Supplier's operational region (e.g., US, CN, GB) - affects grid intensity.",
                    },
                    {
                        field: "Sector",
                        description:
                            "Industry sector (e.g., Manufacturing, Technology) - affects emission multipliers.",
                    },
                    {
                        field: "Annual Spend",
                        description: "Optional spend amount - improves AI estimate accuracy.",
                    },
                ]}
            />

            <MutedP className="mt-4">
                Once all fields are filled → click <span className="font-semibold">“Add Supplier”</span> to
                generate AI emissions estimate.
            </MutedP>
        </div>
    );
}

/** ===================== Suppliers Information ===================== */
function SuppliersInfoGuide() {
    return (
        <div className="rounded-2xl bg-zinc-50 p-5 sm:p-6">
            {/* Title */}
            <h1 className="text-2xl font-bold text-zinc-900">Suppliers Information</h1>

            {/* Section: Table Overview */}
            <h2 className="mt-5 text-lg font-semibold text-zinc-900">Table Overview</h2>
            <p className="mt-2 text-zinc-700 text-sm leading-6">
                Each supplier entry includes:
            </p>
            <ul className="list-disc pl-6 mt-1 space-y-1 text-sm text-zinc-700">
                <li>Name, Contact, Region, Sector</li>
                <li>Engagement Status (Ready/Sent/Received)</li>
                <li>Emissions Data (Actual or AI Estimate)</li>
                <li>Portal URL for data collection</li>
                <li>Action buttons (Copy URL, Delete)</li>
            </ul>

            {/* Section: You can */}
            <p className="mt-5 text-zinc-700 text-sm leading-6 font-medium">You can:</p>
            <ul className="list-disc pl-6 mt-1 space-y-1 text-sm text-zinc-700">
                <li><span className="font-medium">Search</span> suppliers by name or contact.</li>
                <li><span className="font-medium">Select multiple</span> suppliers for bulk URL sending.</li>
                <li><span className="font-medium">Track status</span> from initial contact to data received.</li>
                <li><span className="font-medium">View emissions</span> with clear indicators (Primary data vs AI estimates)</li>
            </ul>

            {/* Section: Filter & Search */}
            <h2 className="mt-6 text-lg font-semibold text-zinc-900">Filter & Search</h2>
            <ul className="list-disc pl-6 mt-2 space-y-1 text-sm text-zinc-700">
                <li>Use search bar for quick supplier lookup</li>
                <li>Select suppliers → Send URLs for bulk engagement</li>
                <li>Individual actions: Copy portal URL, Delete supplier</li>
            </ul>
        </div>
    );
}


/** ===================== Emissions Estimator  ===================== */
function EstimatorGuide() {
    return (
        <div className="rounded-2xl bg-zinc-50 p-5 sm:p-6">
            {/* Section: AI Emissions Estimator */}
            <h1 className="text-2xl font-bold text-zinc-900">AI Emissions Estimator</h1>

            <h2 className="mt-5 text-lg font-semibold text-zinc-900">How it Works:</h2>
            <ul className="list-disc pl-6 mt-2 space-y-1 text-sm text-zinc-700">
                <li><span className="font-medium">Spend-based calculation:</span> Annual spend × emission factors by category</li>
                <li><span className="font-medium">Regional adjustment:</span> Applies grid carbon Intensity (CN: 0.644, US: 0.386 kgCO₂/kWh)</li>
                <li><span className="font-medium">Sector multipliers:</span> Manufacturing 1.2×, Technology 0.7× adjustment</li>
                <li><span className="font-medium">Confidence scoring:</span> 75–95% based on data completeness</li>
            </ul>

            {/* AI Transparency */}
            <h2 className="mt-6 text-lg font-semibold text-zinc-900">✨ AI Transparency</h2>
            <p className="mt-1 text-sm text-zinc-700">
                How we calculate estimation confidence (75–95%):
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-1 text-sm text-zinc-700">
                <li><span className="font-medium">Base confidence 75% –</span> Starting point for all AI estimates using spend-based methodology aligned with GHG Protocol Category 1 guidance</li>
                <li><span className="font-medium">Sector knowledge +10% –</span> Added when supplier’s industry sector is specified (enables industry-specific emission factors instead of generic averages)</li>
                <li><span className="font-medium">Regional data availability +10% –</span> Added when grid intensity data exists for supplier’s country (e.g., China 0.644, US 0.386, GB 0.233 kgCO₂/kWh)</li>
                <li><span className="font-medium">Actual spend data +5% –</span> Added when annual spend amount is provided instead of using default placeholder values</li>
                <li><span className="font-medium">Maximum cap 95% –</span> We never claim 100% confidence as these remain estimates until supplier-reported primary data is received and verified</li>
            </ul>

            <p className="mt-4 text-sm text-zinc-700 font-medium">
                Higher confidence scores indicate:
            </p>
            <ul className="list-disc pl-6 mt-1 space-y-1 text-sm text-zinc-700">
                <li>
                    More complete supplier information, better GHG Protocol alignment, lower uncertainty ranges, and priority targets for actual data collection efforts.
                </li>
                <li>
                    All scoring factors are transparent and based on data completeness – no proprietary “black box” algorithms.
                </li>
            </ul>

            {/* Actions */}
            <h2 className="mt-6 text-lg font-semibold text-zinc-900">Actions:</h2>
            <ul className="list-disc pl-6 mt-2 space-y-1 text-sm text-zinc-700">
                <li>Click <span className="font-medium">“Generate Estimates”</span> to calculate emissions for all suppliers</li>
                <li>View confidence levels and estimation methodology</li>
                <li>Prioritize suppliers for actual data collection</li>
            </ul>

            {/* Scope 3 Insights Dashboard */}
            <h2 className="mt-6 text-lg font-semibold text-zinc-900">Scope 3 Insights Dashboard</h2>
            <p className="mt-1 text-sm text-zinc-700 font-medium">Overview Cards:</p>
            <ul className="list-disc pl-6 mt-1 space-y-1 text-sm text-zinc-700">
                <li>Total Scope 3 emissions (actual + estimated)</li>
                <li>Primary data coverage percentage</li>
                <li>Average AI confidence score</li>
                <li>Active supplier categories</li>
            </ul>

            <p className="mt-4 text-sm text-zinc-700 font-medium">Key Analytics:</p>
            <ul className="list-disc pl-6 mt-1 space-y-1 text-sm text-zinc-700">
                <li><span className="font-medium">Data Quality Assessment:</span> Primary vs AI estimated data breakdown</li>
                <li><span className="font-medium">Category Analysis:</span> Emissions by supplier type with intensity metrics</li>
                <li><span className="font-medium">Regional Analysis:</span> Geographic distribution with transparent grid factors</li>
                <li><span className="font-medium">Priority Suppliers:</span> Top 5 emitters with engagement recommendations</li>
                <li><span className="font-medium">Strategic Actions:</span> Immediate and long-term sustainability initiatives</li>
            </ul>

            {/* Request Data from Suppliers */}
            <h2 className="mt-6 text-lg font-semibold text-zinc-900">Request Data from Suppliers</h2>
            <p className="mt-1 text-sm text-zinc-700 font-medium">Automated Process:</p>
            <p className="mt-1 text-sm text-zinc-700">
                Each supplier receives a unique portal URL when <span className="font-medium">“Send URLs”</span> is clicked. Portal includes:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-1 text-sm text-zinc-700">
                <li>Standardized emissions questionnaire</li>
                <li>Secure data upload capability</li>
                <li>Scope 3 category guidance</li>
                <li>Status tracking (Ready → Sent → Received)</li>
            </ul>

            <p className="mt-4 text-sm text-zinc-700 font-medium">Use this for:</p>
            <ul className="list-disc pl-6 mt-1 space-y-1 text-sm text-zinc-700">
                <li>Scope 3 Category 1–15 comprehensive tracking</li>
                <li>Supplier sustainability program engagement</li>
                <li>Data quality improvement and verification</li>
                <li>ESG reporting preparation with confidence indicators</li>
            </ul>

            <p className="mt-4 text-sm text-zinc-700 font-medium">Key Benefits:</p>
            <ul className="list-disc pl-6 mt-1 space-y-1 text-sm text-zinc-700">
                <li>AI estimates provide immediate baseline while collecting actual data</li>
                <li>Transparent methodology builds supplier trust</li>
                <li>Actionable insights drive strategic procurement decisions</li>
            </ul>
        </div>
    );
}
