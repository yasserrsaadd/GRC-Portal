export const formatNumber = (n: number) =>
new Intl.NumberFormat(undefined, { maximumFractionDigits: 1 }).format(n);


export const safePercent = (n: number) => Math.max(0, Math.min(100, Math.round(n)));


export const totalAi = (rows: ReadonlyArray<{ aiEstimate: number }>) =>
rows.reduce((acc, r) => acc + (Number.isFinite(r.aiEstimate) ? r.aiEstimate : 0), 0);