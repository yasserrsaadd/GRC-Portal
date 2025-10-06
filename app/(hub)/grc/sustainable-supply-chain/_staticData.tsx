import { BiLeaf } from "react-icons/bi";
import { RiGlobalLine } from "react-icons/ri";
import { MdInsertChartOutlined } from "react-icons/md";

import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { CiShare2 } from "react-icons/ci";
import { FaChartBar } from "react-icons/fa";
import { IoShieldOutline } from "react-icons/io5";
import { FaRegFileAlt } from "react-icons/fa";
import { MdOutlineFileDownload } from "react-icons/md";

export const frameWorks = [
    {
        icon: <BiLeaf size={24} />,
        title: "ChainSight Sustainable Procurement",
        description:
            "Comprehensive sustainable procurement assessment aligned with ISO 20400 and GRI standards",
        categories: 6,
        questions: 30,
        time: "45-60 minutes",
        compliance: null, // No compliance data for this assessment
        link: '/grc/sustainable-supply-chain/CSP'
    },
    {
        icon: <IoShieldOutline size={24} />,
        title: "EU Deforestation Regulation (EUDR)",
        description:
            "Comprehensive EUDR compliance assessment for deforestation-free supply chains",
        categories: 7,
        questions: 25,
        time: "60-90 minutes",
        compliance: {
            deadline: "Large companies: 30 Dec 2025 | SMEs: 30 Jun 2026",
        },
        link: '/grc/sustainable-supply-chain/EUDR',

    },
    {
        icon: <RiGlobalLine size={24} />,
        title: "Corporate Sustainability Due Diligence Directive (CSDDD)",
        description:
            "EU Corporate Sustainability Due Diligence assessment for human rights and environmental impacts",
        categories: 9,
        questions: 35,
        time: "90-120 minutes",
        compliance: {
            deadline: "Group 1: 2027 | Group 2: 2028 | Group 3: 2029",
        },
        link: '/grc/sustainable-supply-chain/CSDDD',
    },
    {
        icon: <MdInsertChartOutlined size={24} />,
        title: "Carbon Border Adjustment Mechanism (CBAM)",
        description:
            "EU CBAM compliance assessment for carbon-intensive imports (cement, iron/steel, aluminum, fertilizers, electricity, hydrogen)",
        categories: 5,
        questions: 20,
        time: "45-75 minutes",
        compliance: {
            deadline:
                "Transitional reporting: Oct 2023 | Full implementation: 2026",
        },
        link: '/grc/sustainable-supply-chain/CBAM',
    },
];


export const KeyPlatformFeatures = [
    {
        icon: <IoMdCheckmarkCircleOutline size={24} />,
        label: "AI-powered risk analysis",
    },
    {
        icon: <CiShare2 size={24} />,
        label: "Supplier self-assessment URLs",
    },
    {
        icon: <FaChartBar size={24} />,
        label: "Consistent scoring methodology",
    },
    {
        icon: <IoShieldOutline size={24} />,
        label: "Regulatory compliance tracking",
    },
    {
        icon: <FaRegFileAlt size={24} />,
        label: "Evidence collection system",
    },
    {
        icon: <MdOutlineFileDownload size={24} />,
        label: "Automated reporting",
    },
];


import { PiBuildingApartmentLight } from "react-icons/pi";
import { PiUsersThree } from "react-icons/pi";
export const AssessmentTypeData = [
  {
    type: "internal",
    title: "Internal Assessment",
    subTitle:
      "Assess your own organization’s compliance and readiness for ChainSight Sustainable Procurement requirements.",
    icon: <PiBuildingApartmentLight size={24}/>,
    detailsList: [
      "Self-evaluation mode",
      "Internal compliance tracking",
      "Strategic planning support",
    ],
  },
  {
    type: "supplier",
    title: "Supplier Assessment",
    subTitle:
      "Evaluate supplier compliance and capabilities for ChainSight Sustainable Procurement requirements.",
    icon: <PiUsersThree size={24}/>,
    detailsList: [
      "Supplier evaluation mode",
      "Shareable assessment URLs",
      "Risk categorization",
    ],
  },
];


export const sustainableSectorsData = [
    "Agriculture",
    "Automotive",
    "Aerospace & Defense",
    "Chemicals",
    "Construction",
    "Consumer Goods",
    "Education",
    "Energy & Utilities",
    "Financial Services",
    "Food & Beverage",
    "Government",
    "Healthcare",
    "Hospitality & Leisure",
    "Industrial Manufacturing",
    "IT & Technology",
    "Logistics & Transportation",
    "Media & Communications",
    "Mining & Metals",
    "Pharmaceuticals",
    "Real Estate",
    "Retail & Wholesale",
    "Other",
  ]

export const sustainableCompanySizeData = ["Micro", "Small", "Medium", "Large", "Enterprise"]
export const sustainableRelationshipData = [
    "Strategic",
    "Preferred",
    "Approved",
    "Potential",
    "High-Risk",
  ]


export  const overviewCards = [
    {
      title: "Framework Details",
      items: [
        "Categories: 6",
        "Questions: 30",
        "Estimated Time: 45-60 minutes",
        "Applicability: All industries and supplier types",
      ],
    },
    {
      title: "Maturity Levels",
      items: [
        "Beginning (1-2)",
        "Developing (2-3)",
        "Maturing (3-4)",
        "Advanced (4-5)",
        "Leading (5)",
      ],
    },
  ];