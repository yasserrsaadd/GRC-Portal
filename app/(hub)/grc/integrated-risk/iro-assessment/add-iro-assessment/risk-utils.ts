export type RiskLevel = "Low" | "Medium" | "High";

export const MAX_LIKELIHOOD = 5;
export const MAX_IMPACT = 5;
export const MAX_CONTROLS = 3;

export function getRiskLevel(score: number): RiskLevel {
    if (score <= 5) return "Low";
    if (score <= 12) return "Medium";
    return "High";
}

export function computeInherentScore(likelihood: number, impact: number): number {
    return likelihood * impact;
}

export function computeResidualScore(
    inherentScore: number,
    controls: number
): number {
    return Math.max(1, inherentScore - controls * 2);
}

export interface RiskPalette {
    cardBg: string;
    cardBorder: string;
    numberText: string;
    badgeBg: string;
    badgeText: string;
}

const LEVEL_PALETTES: Record<RiskLevel, RiskPalette> = {
    Low: {
        cardBg: "bg-sky-50/80",
        cardBorder: "border-sky-100",
        numberText: "text-sky-900",
        badgeBg: "bg-white/90",
        badgeText: "text-sky-900",
    },
    Medium: {
        cardBg: "bg-amber-50/80",
        cardBorder: "border-amber-100",
        numberText: "text-amber-900",
        badgeBg: "bg-white/90",
        badgeText: "text-amber-900",
    },
    High: {
        cardBg: "bg-rose-50/80",
        cardBorder: "border-rose-100",
        numberText: "text-rose-900",
        badgeBg: "bg-white/90",
        badgeText: "text-rose-900",
    },
};

export function getRiskPalette(level: RiskLevel): RiskPalette {
    return LEVEL_PALETTES[level];
}
