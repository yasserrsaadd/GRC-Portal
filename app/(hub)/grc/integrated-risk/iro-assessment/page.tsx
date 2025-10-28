'use client'
import { Button } from '@/components/common';
import HeatMap from '@/components/iroSystem/HeatMap';
import IroRiskTable from '@/components/iroSystem/IroRiskTable';
import { AlertTriangle, Download, Plus, Search, TrendingUp } from 'lucide-react';

import React, { useState } from "react";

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
      <h1 className="text-2xl font-bold mb-2">
        IRO Assessment
      </h1>
      <div className="rounded-lg mb-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="rounded-lg p-3 border border-border-strong">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs mb-1">Total Risks</div>
                <div className="text-2xl font-bold">47</div>
              </div>
              <TrendingUp className="w-8 h-8" />
            </div>
          </div>

          <div className="rounded-lg p-3 border border-border-strong">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs mb-1">Critical Risks</div>
                <div className="text-2xl font-bold">8</div>
              </div>
              <AlertTriangle className="w-8 h-8" />
            </div>
          </div>

          <div className="rounded-lg p-3 border border-border-strong">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs mb-1">Outside Appetite</div>
                <div className="text-2xl font-bold">12</div>
              </div>
            </div>
          </div>

          <div className="rounded-lg p-3 border border-border-strong">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs mb-1">Overdue Reviews</div>
                <div className="text-2xl font-bold">5</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <HeatMap />

      {/* Table Controls */}
      <div className="border border-border-strong rounded-t-lg p-4 flex items-center justify-between">
        <button className="flex items-center gap-2 px-4 py-2 border border-border-strong rounded-lg text-sm">
          <Download className="w-4 h-4" />
          Export
        </button>

        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Find"
              value={searchTerm}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-border-strong rounded-lg text-sm w-64"
            />
          </div>

          <Button className="flex items-center gap-2 px-4 py-2 bg-primary rounded-lg hover:bg-primary/80 text-sm font-medium">
            <Plus className="w-4 h-4" />
            Add Risk
          </Button>
        </div>
      </div>

      {/* Risk Table */}
      <IroRiskTable />

      {/* Legend Footer */}
      <div className="mt-4 border border-blue-200 rounded-lg p-3 text-xs">
        <strong>Legend:</strong> L = Likelihood (1-5) | I = Impact (1-5) | Score = L × I |
        <span className="font-bold ml-2">Within Appetite</span> |
        <span className="font-bold ml-2">Review Required</span> |
        <span className="font-bold ml-2">Outside Appetite</span>
      </div>
    </div>
  );
}
