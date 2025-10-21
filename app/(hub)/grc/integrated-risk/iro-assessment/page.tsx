'use client'
import { AlertTriangle, Download, Edit2, Eye, Plus, Search, Trash2, TrendingUp } from 'lucide-react';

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

interface LevelColor {
  bg: string;
  text: string;
  border: string;
}

interface AppetiteIcon {
  icon: string;
  color: string;
  label: string;
}

export default function IroAssessmentPage() {
  const [sortColumn, setSortColumn] = useState<string>('riskLevel');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [hoveredCell, setHoveredCell] = useState<string | null>(null);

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

  const getLevelColor = (level: RiskLevel): LevelColor => {
    const colors: Record<RiskLevel, LevelColor> = {
      'LOW': { bg: 'bg-green-100', text: 'text-green-700', border: 'border-green-300' },
      'MEDIUM': { bg: 'bg-yellow-100', text: 'text-yellow-700', border: 'border-yellow-300' },
      'HIGH': { bg: 'bg-orange-100', text: 'text-orange-700', border: 'border-orange-300' },
      'CRITICAL': { bg: 'bg-red-100', text: 'text-red-700', border: 'border-red-300' }
    };
    return colors[level] || colors['MEDIUM'];
  };

  const getAppetiteIcon = (appetite: RiskAppetite): AppetiteIcon => {
    const icons: Record<RiskAppetite, AppetiteIcon> = {
      'within': { icon: '', color: 'text-green-600', label: 'Within Appetite' },
      'review': { icon: '', color: 'text-yellow-600', label: 'Review Required' },
      'outside': { icon: '', color: 'text-red-600', label: 'Outside Appetite' }
    };
    return icons[appetite] || icons['within'];
  };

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

  const getCellColor = (score: number): string => {
    if (score <= 3) return 'bg-green-400';
    if (score <= 6) return 'bg-yellow-400';
    if (score <= 12) return 'bg-orange-400';
    return 'bg-red-500';
  };

  return (
    <div className="space-y-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          IRO Assessment
        </h1>
        <div className="bg-gradient-to-r from-teal-50 to-blue-50 border-2 border-teal-200 rounded-lg p-4 mb-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-lg p-3 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-gray-600 mb-1">Total Risks</div>
                <div className="text-2xl font-bold text-gray-800">47</div>
              </div>
              <TrendingUp className="w-8 h-8 text-teal-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-3 border border-red-200">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-gray-600 mb-1">Critical Risks</div>
                <div className="text-2xl font-bold text-red-600">8</div>
              </div>
              <AlertTriangle className="w-8 h-8 text-red-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-3 border border-orange-200">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-gray-600 mb-1">Outside Appetite</div>
                <div className="text-2xl font-bold text-orange-600">12</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-3 border border-yellow-200">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-gray-600 mb-1">Overdue Reviews</div>
                <div className="text-2xl font-bold text-yellow-600">5</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Heat Map */}
      <div className="bg-white border rounded-lg p-6 mb-6">
        <div className="mb-4">
          <h3 className="font-semibold text-gray-800 text-lg">Risk Heat Map</h3>
          <p className="text-xs text-gray-600 mt-1">Click on cells to filter risks by score range</p>
        </div>
        
        <div className="relative">
          {/* Y-axis label */}
          <div className="absolute -left-16 top-1/2 -translate-y-1/2 -rotate-90 text-sm font-medium text-gray-600">
            Impact →
          </div>
          
          <div className="flex items-start gap-4">
            {/* Heat Map Grid */}
            <div className="flex-1">
              <div className="grid grid-cols-6 gap-1">
                {/* Header row */}
                <div></div>
                {[1, 2, 3, 4, 5].map(i => (
                  <div key={i} className="text-center text-xs font-medium text-gray-600 pb-1">{i}</div>
                ))}
                
                {/* Grid rows */}
                {[5, 4, 3, 2, 1].map(likelihood => (
                  <div key={likelihood}>
                    <div className="flex items-center justify-end pr-2 text-xs font-medium text-gray-600">
                      {likelihood}
                    </div>
                    {[1, 2, 3, 4, 5].map(impact => {
                      const cell = heatMapData.find(d => d.likelihood === likelihood && d.impact === impact) as HeatMapCell;
                      const isHovered = hoveredCell === `${likelihood}-${impact}`;
                      return (
                        <div
                          key={`${likelihood}-${impact}`}
                          className={`aspect-square m-1 rounded ${cell ? getCellColor(cell.score) : ''} flex items-center justify-center text-white font-bold text-sm cursor-pointer transition-all ${
                            isHovered ? 'ring-4 ring-teal-600 scale-105' : ''
                          }`}
                          onMouseEnter={() => setHoveredCell(`${likelihood}-${impact}`)}
                          onMouseLeave={() => setHoveredCell(null)}
                          title={cell ? `Score: ${cell.score} | ${cell.count} risk(s)` : ''}
                        >
                          {cell && cell.count > 0 && (
                            <div className="relative">
                              <div className="w-3 h-3 bg-white rounded-full border-2 border-gray-800"></div>
                              {cell.count > 1 && (
                                <div className="absolute -top-1 -right-1 bg-gray-800 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                                  {cell.count}
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
              
              {/* X-axis label */}
              <div className="text-center text-sm font-medium text-gray-600 mt-2">
                ← Likelihood →
              </div>
            </div>

            {/* Legend */}
          </div>
        </div>
            <div className="space-y-2">
              <div className='flex gap-4'>
                <div className="text-xs font-semibold text-gray-700 mb-2">Risk Level</div>
                <div className="flex items-center gap-2 text-xs">
                  <div className="w-4 h-4 bg-green-400 rounded"></div>
                  <span>Low (1-3)</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <div className="w-4 h-4 bg-yellow-400 rounded"></div>
                  <span>Medium (4-6)</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <div className="w-4 h-4 bg-orange-400 rounded"></div>
                  <span>High (7-12)</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <div className="w-4 h-4 bg-red-500 rounded"></div>
                  <span>Critical (13-25)</span>
                </div>
              </div>
              <div className="flex gap-4 border-t pt-2 mt-2">
                <div className="text-xs font-semibold text-gray-700 mb-2">Risk Appetite</div>
                <div className="flex items-center gap-2 text-xs">
                  <span>Within (1-6)</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <span>Review (7-12)</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <span>Outside (13-25)</span>
                </div>
              </div>
            </div>
      </div>

      {/* Table Controls */}
      <div className="bg-white border rounded-t-lg p-4 flex items-center justify-between">
        <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm">
          <Download className="w-4 h-4" />
          Export
        </button>
        
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Find"
              value={searchTerm}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm w-64 focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
            />
          </div>
          
          <button className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 text-sm font-medium">
            <Plus className="w-4 h-4" />
            Add Risk
          </button>
        </div>
      </div>

      {/* Risk Table */}
      <div className="bg-white border border-t-0 rounded-b-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600">
                  Risk ID
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600">
                  Event
                </th>
                <th className="px-4 py-3 text-center text-xs font-medium text-gray-600">
                  L
                </th>
                <th className="px-4 py-3 text-center text-xs font-medium text-gray-600">
                  I
                </th>
                {/* CRITICAL ADDITION 2: Risk Score Column */}
                <th className="px-4 py-3 text-center text-xs font-medium text-gray-600">
                  Score
                </th>
                {/* CRITICAL ADDITION 3: Risk Level with Appetite */}
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600">
                  Risk Level
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600">
                  Risk Owner
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600">
                  Due Date
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600">
                  Status
                </th>
                <th className="px-4 py-3 text-center text-xs font-medium text-gray-600">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {risks.map((risk, idx) => {
                const levelColors = getLevelColor(risk.level as RiskLevel);
                const appetiteInfo = getAppetiteIcon(risk.appetite as RiskAppetite);
                
                return (
                  <tr key={risk.id || idx} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm font-medium text-gray-900">
                      {risk.id}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-700">
                      {risk.event}
                    </td>
                    <td className="px-4 py-3 text-center text-sm text-gray-700">
                      {risk.likelihood}
                    </td>
                    <td className="px-4 py-3 text-center text-sm text-gray-700">
                      {risk.impact}
                    </td>
                    {/* CRITICAL ADDITION 2: Score Display */}
                    <td className="px-4 py-3 text-center">
                      <div className="inline-flex items-center gap-1 bg-gray-100 px-2 py-1 rounded text-sm font-bold text-gray-800">
                        {risk.score}
                      </div>
                    </td>
                    {/* CRITICAL ADDITION 3: Risk Level with Appetite Indicator */}
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${levelColors.bg} ${levelColors.text} border ${levelColors.border}`}>
                          {risk.level}
                        </span>
                        <span 
                          className={`${appetiteInfo.color} font-bold text-lg`}
                          title={appetiteInfo.label}
                        >
                          {appetiteInfo.icon}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-700">
                      {risk.owner}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-700">
                      {new Date(risk.dueDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: '2-digit' })}
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex px-2 py-1 rounded text-xs font-medium bg-orange-100 text-orange-700">
                        {risk.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-center gap-2">
                        <button className="p-1 text-gray-600 hover:text-teal-600" title="View Details">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-1 text-gray-600 hover:text-teal-600" title="Edit">
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button className="p-1 text-gray-600 hover:text-red-600" title="Delete">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Legend Footer */}
      <div className="mt-4 bg-blue-50 border border-blue-200 rounded-lg p-3 text-xs text-gray-700">
        <strong>Legend:</strong> L = Likelihood (1-5) | I = Impact (1-5) | Score = L × I | 
        <span className="text-green-600 font-bold ml-2">Within Appetite</span> | 
        <span className="text-yellow-600 font-bold ml-2">Review Required</span> | 
        <span className="text-red-600 font-bold ml-2">Outside Appetite</span>
      </div>
    </div>
  );
}
