import { FC, SVGProps } from 'react';
import {
    ConnectorsIcon,
    CSRDReadinessIcon,
    DecarbonisationIcon,
    DocVaultIcon,
    DoubleMaterialityIcon,
    EmissionsCalculationIcon,
    GreenSightIcon,
    NewIssbReportingSuiteIcon,
    SDGAlignmentIcon,
    StakeholderEngagementIcon,
    SupplyChainIcon,
    FinancedEmissionsIcon,
    DataValidationIcon,
    UserDashboardIcon,
    CarbonIcon,
    GrcIcon,
    MitigationStrategies,
    IROIdentification,
    Auditicon,
    AnalyticsReporting,
    DataFoundationIcon,
    DocumentCenterIcon,
    GreenHubIcons,
    ReportingIcon,
    IoIosWarning
} from "@/public/assets/ImageSVG.jsx";

// Define a type for SVG components that require a color prop
type ColorSVGComponent = FC<{ color: string }>;

// Create a union type that can handle both regular SVG components and those that require a color prop
type IconType = FC<SVGProps<SVGSVGElement>> | ColorSVGComponent;

interface MenuLink {
    Icon?: IconType;
    title: string;
    url: string;
}

interface MenuSection {
    menuTitle: string;
    systemIcon: IconType;
    isActive: boolean;
    menuLinks: MenuLink[];
}

export const GetStart: MenuSection[] = [
    {
        menuTitle: "Dashboard",
        systemIcon: UserDashboardIcon,
        isActive: true,
        menuLinks: [
            {
                title: "Your Dashboard",
                url: "/dashboard/notifications",
            },

            {
                Icon: SDGAlignmentIcon,
                title: "Intelligence Hub",
                url: "/dashboard/intelligence-hub",
            },
        ],
    },
    {
        menuTitle: "Carbon",
        systemIcon: CarbonIcon,
        isActive: false,
        menuLinks: [
            {
                Icon: EmissionsCalculationIcon,
                title: "Emissions Calculation",
                url: "/net-zero/general",
            },
            {
                Icon: SupplyChainIcon,
                title: "Scope3Connect",
                url: "/net-zero/suppliers/Add-Supplier",
            },
            {
                Icon: DecarbonisationIcon,
                title: "Decarbonisation",
                url: "/net-zero/decarbonize",
            },
            {
                Icon: FinancedEmissionsIcon,
                title: "Financed Emissions",
                url: "/net-zero/financed-emissions",
            },
        ],
    },
    //Levelup GRC
    {
        menuTitle: "LevelUp GRC",
        systemIcon: GrcIcon,
        isActive: false,
        menuLinks: [
            {
                Icon: IoIosWarning,
                title: "Integrated Risk & Audit",
                url: "/green-shield/financial/ESG-risk-management/main",
            },

            {
                Icon: MitigationStrategies,
                title: "Due Diligence",
                url: "/Grc/due-diligence",
            },
            // csrd readniess + issb readniess
            {
                Icon: IROIdentification,
                title: "Regulatory Readiness",
                url: "/Grc/regulatory-readiness",
            },
            {
                Icon: Auditicon,
                title: "ChainSight",
                url: "/Grc/chain-sight",
            },
            {
                Icon: AnalyticsReporting,
                title: "Anti-greenwashing Rule",
                url: "/Grc/anti-green-washing",
            },
        ],
    },

    // Reporting
    {
        menuTitle: "Insights & Reporting",
        systemIcon: ReportingIcon,
        isActive: false,
        menuLinks: [
            {
                Icon: GreenSightIcon,
                title: "Sustain360",
                url: "/Insights-reporing/greensight",
            },
            {
                Icon: StakeholderEngagementIcon,
                title: "Stakeholder Engagement",
                url: "/Insights-reporing/stakholder-engagment",
            },
            {
                Icon: DoubleMaterialityIcon,
                title: "Materiality Assessment",
                url: "/Insights-reporing/materiality-assessment",
            },
            {
                Icon: NewIssbReportingSuiteIcon,
                title: "ESG Reporting Suite",
                url: "/Insights-reporing/issb-reporting-suite",
            },
            {
                Icon: CSRDReadinessIcon,
                title: "FinanceGuard",
                url: "/Insights-reporing/financeguard",
            },
            {
                Icon: CSRDReadinessIcon,
                title: "SDG & Impact",
                url: "/Insights-reporing/sdg-impact",
            },
        ],
    },

    // Data Foundation
    {
        menuTitle: "Data Foundation",
        systemIcon: DataFoundationIcon,
        isActive: false,
        menuLinks: [

            {
                Icon: ConnectorsIcon,
                title: "Data Collection",
                url: "/Data-foundation/data-collection",
            },
            {
                Icon: DataValidationIcon,
                title: "Data Validation",
                url: "/net-zero/data-validation",
            },
        ],
    },

    // Document Center
    {
        menuTitle: "Document Center",
        systemIcon: DocumentCenterIcon,
        isActive: false,
        menuLinks: [
            {
                Icon: DocVaultIcon,
                title: "DocVault",
                url: "/Document-Center/docvault",
            },
        ],
    },

    // Green Hub
    {
        menuTitle: "GreenHub",
        systemIcon: GreenHubIcons,
        isActive: false,
        menuLinks: [
            {
                title: "Your GreenHub",
                url: "/green-shield/main-page",
            },
            {
                title: "Peer Community",
                url: "/green-shield/peers-community",
            },
            {
                title: "Academy",
                url: "/green-shield/academy",
            },
            {
                title: "Resources",
                url: "/green-shield/resources",
            },
        ],
    },
];

