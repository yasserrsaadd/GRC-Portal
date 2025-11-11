import type React from "react";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface CompanyData {
  Company: string;
  ESGScore: number;
  Emissions: string;
  WaterUsage: string;
  Governance: string;
}

const ESGPerformance: React.FC = () => {
  const elements: CompanyData[] = [
    {
      Company: "Your Company",
      ESGScore: 73,
      Emissions: "245 tCO₂e",
      WaterUsage: "12.4 ML",
      Governance: "82%",
    },
    {
      Company: "Peer A",
      ESGScore: 73,
      Emissions: "210 tCO₂e",
      WaterUsage: "10.2 ML",
      Governance: "85%",
    },
    {
      Company: "Peer B",
      ESGScore: 73,
      Emissions: "267 tCO₂e",
      WaterUsage: "15.1 ML",
      Governance: "79%",
    },
    {
      Company: "Industry Avg",
      ESGScore: 73,
      Emissions: "235 tCO₂e",
      WaterUsage: "13.8 ML",
      Governance: "81%",
    },
  ];

  return (
    <div className="bg-[#FFFFFF] w-full dark:bg-[#1E1E1E] border border-[#E8E7EA] p-5 rounded-lg dark:border-[#444444]">
         <h3 className="text-2xl font-bold text-[#272727] dark:text-[#FFFFFF] mb-4">
        ESG Performance Comparison
      </h3>
      <div className="overflow-hidden rounded-lg border border-gray-200">
     
        <Table>
          <TableHeader>
            <TableRow className="border-b border-gray-200 bg-[#F5F4F5E3] hover:bg-gray-50">
              <TableHead className="text-left text-sm font-medium text-gray-700 py-4 px-6">
                Company
              </TableHead>
              <TableHead className="text-center text-sm font-medium text-gray-700 py-4 px-6">
                ESG Score
              </TableHead>
              <TableHead className="text-center text-sm font-medium text-gray-700 py-4 px-6">
                Emissions
              </TableHead>
              <TableHead className="text-center text-sm font-medium text-gray-700 py-4 px-6">
                Water Usage
              </TableHead>
              <TableHead className="text-center text-sm font-medium text-gray-700 py-4 px-6">
                Governance
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {elements.map((element, idx) => (
              <TableRow
                key={element.Company}
                className={`border-b border-gray-100  transition-colors ${
                  idx === 0 ? 'bg-[#07838F1A] hover:bg-teal-50' : 'bg-white'
                }`}
              >
                <TableCell className="py-5 px-6 text-sm font-medium text-gray-900">
                  {element.Company}
                </TableCell>
                <TableCell className="py-5 px-6">
                  <div className="flex items-center gap-3 justify-center">
                    <span className="text-sm font-semibold text-gray-900 min-w-[20px]">
                      {element.ESGScore}
                    </span>
                    <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#359A9B] rounded-full transition-all"
                        style={{ width: `${element.ESGScore}%` }}
                      />
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-center py-5 px-6 text-sm text-gray-700">
                  {element.Emissions}
                </TableCell>
                <TableCell className="text-center py-5 px-6 text-sm text-gray-700">
                  {element.WaterUsage}
                </TableCell>
                <TableCell className="text-center py-5 px-6 text-sm font-medium text-gray-900">
                  {element.Governance}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );    

};

export default ESGPerformance;


