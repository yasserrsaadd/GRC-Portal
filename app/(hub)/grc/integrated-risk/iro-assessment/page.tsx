'use client'
import HeatMap from '@/components/iroSystem/HeatMap';
import IroRiskTable from '@/components/iroSystem/IroRiskTable';
import { TrendingUp } from 'lucide-react';

import { useState } from "react";
import { FiClock } from 'react-icons/fi';
import { IoIosInformationCircleOutline } from 'react-icons/io';
import { MdOutlineClose } from 'react-icons/md';

type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
type RiskAppetite = 'within' | 'review' | 'outside';
type RiskStatus = 'PENDING' | 'COMPLETE' | 'REVIEW';

interface Risk {
  id: string;
  event: string;
  likelihood: number;
  impact: number;
  score: number;
  level: RiskLevel;
  appetite: RiskAppetite;
  owner: string;
  dueDate: string;
  status: RiskStatus | string; // fallback for future types
}

interface HeatMapCell {
  likelihood: number;
  impact: number;
  score: number;
  count: number;
  riskIds: string[];
}


export default function IroAssessmentPage() {
  const [searchTerm, setSearchTerm] = useState<string>('');

  const risks: Risk[] = [
    {
      id: 'IM055',
      event: 'Supplier Labor Rights Violation',
      likelihood: 1,
      impact: 5,
      score: 5,
      level: 'MEDIUM',
      appetite: 'within',
      owner: 'Jane Doe; Compliance Manager',
      dueDate: '2025-11-15',
      status: 'PENDING'
    },
    {
      id: 'IM056',
      event: 'Unauthorized User Access Provisioning',
      likelihood: 3,
      impact: 5,
      score: 15,
      level: 'HIGH',
      appetite: 'review',
      owner: 'John Smith; IT Risk Manager',
      dueDate: '2025-11-20',
      status: 'PENDING'
    },
    {
      id: 'IM057',
      event: 'Carbon Emission Reporting Inaccuracy',
      likelihood: 5,
      impact: 5,
      score: 25,
      level: 'CRITICAL',
      appetite: 'outside',
      owner: 'Sarah Lee; Sustainability Lead',
      dueDate: '2025-12-01',
      status: 'PENDING'
    }
  ];



  // Calculate heat map data
  const heatMapData: HeatMapCell[] = [];
  for (let likelihood = 5; likelihood >= 1; likelihood--) {
    for (let impact = 1; impact <= 5; impact++) {
      const score = likelihood * impact;
      const risksInCell = risks.filter(r => r.likelihood === likelihood && r.impact === impact);
      heatMapData.push({
        likelihood,
        impact,
        score,
        count: risksInCell.length,
        riskIds: risksInCell.map(r => r.id)
      });
    }
  }


  return (
    <div className="space-y-6">
      <div className="rounded-lg mb-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="rounded-lg p-3 border border-primary bg-primary/10" >
            <div className="flex items-center justify-between text-primary">
              <div>
                <div className="text-sm font-semibold mb-1">Total Risks</div>
                <div className="text-2xl font-bold">47</div>
              </div>
              <TrendingUp className="w-8 h-8" />
            </div>
          </div>

          <div className="rounded-lg p-3 border border-danger bg-danger/20">
            <div className="flex items-center justify-between text-danger">
              <div>
                <div className="text-sm font-semibold mb-1">Critical Risks</div>
                <div className="text-2xl font-bold">8</div>
              </div>
              <IoIosInformationCircleOutline className="w-8 h-8" />
            </div>
          </div>

          <div className="rounded-lg p-3 border border-warning bg-warning/20">
            <div className="flex items-center justify-between text-warning">
              <div>
                <div className="text-sm font-semibold mb-1">Outside Appetite</div>
                <div className="text-2xl font-bold">12</div>
              </div>
              <MdOutlineClose size={29} />
            </div>
          </div>

          <div className="rounded-lg p-3 border border-success bg-success/30">
            <div className="flex items-center justify-between text-success">
              <div>
                <div className="text-sm font-semibold mb-1">Overdue Reviews</div>
                <div className="text-2xl font-bold">5</div>
              </div>
              <FiClock size={29} />
            </div>
          </div>
        </div>
      </div>

      <HeatMap />

      {/* Table Controls */}

      {/* Risk Table */}
      <IroRiskTable />

      {/* Legend Footer */}
      <div className="mt-4 border border-primary flex gap-2 bg-primary/10 rounded-lg p-3 text-xs">
        <strong>Legend:</strong> L = Likelihood (1-5) | I = Impact (1-5) | Score = L × I |
        <span className="font-bold ml-2 text-success">✓ Within Appetite</span> |
        <span className="font-bold flex gap-2 items-center text-warning ml-2"> <IoIosInformationCircleOutline size={18} /> Review Required</span> |
        <span className="font-bold ml-2 text-danger"> ✕ Outside Appetite</span>
      </div>
    </div>
  );
}
