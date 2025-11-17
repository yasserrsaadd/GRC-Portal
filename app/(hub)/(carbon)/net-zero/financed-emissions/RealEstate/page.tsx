"use client"
import { useState } from "react";
import Requests from "@/lib/api/index";
import CommercialProperties from "./_components/CommercialRealEstate";
import PortfolioSummary from "./_components/PortfolioSummary";
import RegionalSettings from "./_components/RegionalSettings";
import ResidentialProperties from "./_components/ResidentialProperties";
import { Button } from "@/components/ui/button";
import Result from "./_components/Result";

interface ResidentialGroup {
  id: number;
  name: string;
  vehicleType: string;
  totalOutstanding: string;
  avgPropertyValue: string;
  avgPropertySize: string;
  primaryRegion: string;
  avgBuildingAge: string;
  heatingType: string;
  dataSource: string;
  energyRatingA: string;
  energyRatingB: string;
  energyRatingC: string;
  energyRatingD: string;
  energyRatingE: string;
  energyRatingF: string;
  energyRatingG: string;
}

interface CommercialGroup {
  id: number;
  name: string;
  vehicleType: string;
  totalOutstanding: string;
  avgPropertyValue: string;
  avgPropertySize: string;
  property: string;
  avgBuildingAge: string;
  heatingType: string;
  dataSource: string;
}

interface RegionalSettings {
  primaryMarket: string;
  gridEmissionFactor: string;
  gasEmissionFactor: string;
  includeScope3: string;
}

interface RealEstateData {
  portfolio_summary: {
    total_loan_amount_million: number;
    emission_intensity_tco2e_per_million_usd: number;
    total_properties: number;
    average_loan_to_value_ratio: number;
    weighted_data_quality_score: number;
  };
  category_breakdown: {
    building_emissions_tco2e: number;
    category_name: string;
    loan_amount_million: number;
    loan_to_value_ratio: number;
    data_quality_score: number;
    property_count: number;
  }[];
}

const RealEstateView: React.FC = () => {
  const [error, setError] = useState<string | null>(null);
  const [realEstateData, setRealEstateData] = useState<RealEstateData | undefined>(undefined);
  const [residentialGroups, setResidentialGroups] = useState<ResidentialGroup[]>([
    {
      id: 1,
      name: "Single Family Home 1",
      vehicleType: "",
      totalOutstanding: "", 
      avgPropertyValue: "", 
      avgPropertySize: "",
      primaryRegion: "",
      avgBuildingAge: "",
      heatingType: "",
      dataSource: "",
      energyRatingA: "",
      energyRatingB: "",
      energyRatingC: "",
      energyRatingD: "",
      energyRatingE: "",
      energyRatingF: "",
      energyRatingG: "",
    },
  ]);

  const [commercialGroups, setCommercialGroups] = useState<CommercialGroup[]>([
    {
      id: 1,
      name: "Office Building",
      vehicleType: "",
      totalOutstanding: "", 
      avgPropertyValue: "", 
      avgPropertySize: "",
      property: "", 
      avgBuildingAge: "", 
      heatingType: "", 
      dataSource: "",
    },
  ]);

  const [regionalSettings, setRegionalSettings] = useState<RegionalSettings>({
    primaryMarket: "",
    gridEmissionFactor: "",
    gasEmissionFactor: "",
    includeScope3: "false", 
  });

  const handleCalculateEmissions = async () => {
  try {
    const residentialCategories = residentialGroups.map((group) => {
      const category: any = {
        category_id: `residential-${group.id}`,
        category_name: group.name,
        property_type: "residential",
        property_count: parseInt(group.vehicleType) || 0,
        total_outstanding: parseFloat(group.totalOutstanding) || 0,
        avg_property_value: parseFloat(group.avgPropertyValue) || 0,
        avg_property_size: parseFloat(group.avgPropertySize) || 0,
        region: group.primaryRegion || "northeast",
        building_age: group.avgBuildingAge || "standard",
        heating_type: group.heatingType || "natural_gas",
        data_source: group.dataSource || "estimated",
      };
      
      if (
        group.energyRatingA ||
        group.energyRatingB ||
        group.energyRatingC ||
        group.energyRatingD ||
        group.energyRatingE ||
        group.energyRatingF ||
        group.energyRatingG
      ) {
        category.epc_distribution = {
          A: parseFloat(group.energyRatingA) || 0,
          B: parseFloat(group.energyRatingB) || 0,
          C: parseFloat(group.energyRatingC) || 0,
          D: parseFloat(group.energyRatingD) || 0,
          E: parseFloat(group.energyRatingE) || 0,
          F: parseFloat(group.energyRatingF) || 0,
          G: parseFloat(group.energyRatingG) || 0,
        };
      }
      return category;
    });

    const commercialCategories = commercialGroups.map((group) => ({
      category_id: `commercial-${group.id}`,
      category_name: group.name,
      property_type: "commercial",
      property_count: parseInt(group.vehicleType) || 0,
      total_outstanding: parseFloat(group.totalOutstanding) || 0,
      avg_property_value: parseFloat(group.avgPropertyValue) || 0,
      total_floor_area: parseFloat(group.avgPropertySize) || 0,
      sub_type: group.property || "office_a",
      green_certified_percent: parseFloat(group.avgBuildingAge) || 0,
      energy_intensity: parseFloat(group.heatingType) || 0,
      data_source: group.dataSource || "benchmarking",
    }));

    const propertyCategories = [
      ...residentialCategories,
      ...commercialCategories,
    ];

    const requestBody = {
      property_categories: propertyCategories,
      regional_settings: {
        primary_market: regionalSettings.primaryMarket || "us",
        grid_emission_factor: parseFloat(regionalSettings.gridEmissionFactor) || 450.0,
        gas_emission_factor: parseFloat(regionalSettings.gasEmissionFactor) || 185.0,
        include_scope3: regionalSettings.includeScope3 === "true",
      },
    };

    const responseData = await Requests.PCAF.realEstate(requestBody);
    if(responseData.success === true){
      setRealEstateData(responseData.data);
      setError(null);
    } else {
      setError(responseData.message || "Failed to calculate emissions");
    }
  } catch (error) {
    console.error("Error calculating emissions:", error);
    setError(error instanceof Error ? error.message : "An unknown error occurred");
  }
};
  return (
    <div>
      <div className="flex flex-col gap-4">
        <PortfolioSummary realEstateData={realEstateData} />
        <ResidentialProperties
          residentialGroups={residentialGroups}
          setResidentialGroups={setResidentialGroups}
        />
        <CommercialProperties
          commercialGroups={commercialGroups}
          setCommercialGroups={setCommercialGroups}
        />
        <RegionalSettings
          regionalSettings={regionalSettings}
          setRegionalSettings={setRegionalSettings}
        />
        <Button
          onClick={handleCalculateEmissions}
          className="w-full bg-primary text-bg-1 hover:bg-primary-hover px-6 py-2 rounded"
        >
          Calculate Portfolio Emissions
        </Button>
        {realEstateData && <Result results={realEstateData} />}
      </div>
    </div>
  );
};

export default RealEstateView;
