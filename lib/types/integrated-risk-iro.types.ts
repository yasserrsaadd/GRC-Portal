type RiskLevel = 'low' | 'medium' | 'high' | 'critical';
interface IRisk{
    actionStatus: string;
    affectedStakeholders: string[];
    alignsWithRiskAppetite: string;
    attachment: string[];
    companyName: string;
    consequences: string;
    controlEffectiveness: number;
    createdAt: string;
    event: string;
    financialExposure: number;
    financialImpactTimeframe: string;
    financialImpactType: string;
    frequency: string;
    impactId: string;
    impactOnSDG: string[];
    impactSeverity: {
        _id: string;
        name: string;
        value: number;
        createdAt: string;
        updatedAt: string;
    };
    inherentRisk: number;
    likelihoodId: {
        _id: string;
        name: string;
        value: number;
        createdAt: string;
        updatedAt: string;
    };
    opportunityID: string;
    progressTracking: number;
    reputationalImpact: {
        _id: string;
        name: string;
        value: number;
        createdAt: string;
        updatedAt: string;
    };
    residualRisk: number;
    riskId: string;
    riskOwner: string;
    riskResponse: string;
    thresholdLevel: RiskLevel;
    trend: string;
    updatedAt: string;
    valueChainScope: string[];
    _id: string;
    error?: any;
}