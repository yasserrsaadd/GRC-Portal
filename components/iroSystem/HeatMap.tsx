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

const HeatMap = () => {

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
    <div>
        
  {/* Heat Map */}
  <div className="border border-border-strong rounded-lg p-6 mb-6">
    <div className="mb-4">
      <h3 className="font-semibold text-lg">Risk Heat Map</h3>
      <p className="text-xs mt-1">Click on cells to filter risks by score range</p>
    </div>
  </div>

  <div className="border border-border-strong rounded-lg p-6 mb-6">
    <div className="mb-4">
      <h3 className="font-semibold text-lg">Risk Heat Map</h3>
      <p className="text-xs mt-1">Click on cells to filter risks by score range</p>
    </div>
    
    <div className="relative">
      {/* Y-axis label */}
      <div className="absolute -left-16 top-1/2 -translate-y-1/2 -rotate-90 text-sm font-medium">
        Impact →
      </div>
      
      <div className="flex items-start gap-4">
        {/* Heat Map Grid */}
        <div className="flex-1">
          <div className="grid grid-cols-6 gap-1">
            {/* Header row */}
            <div></div>
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="text-center text-xs font-medium pb-1">{i}</div>
            ))}
            
            {/* Grid rows */}
            {[5, 4, 3, 2, 1].map(likelihood => (
              <React.Fragment key={likelihood}>
                <div className="flex items-center justify-end pr-2 text-xs font-medium">
                  {likelihood}
                </div>
                {[1, 2, 3, 4, 5].map(impact => {
                  const cell = heatMapData.find(d => d.likelihood === likelihood && d.impact === impact);
                  const isHovered = hoveredCell === `${likelihood}-${impact}`;
                  return (
                    <div
                      key={`${likelihood}-${impact}`}
                      className={`aspect-square rounded ${getCellColor(cell?.score ?? 0)} flex items-center justify-center text-white font-bold text-sm cursor-pointer transition-all ${
                        isHovered ? 'ring-4 ring-teal-600 scale-105' : ''
                      }`}
                      onMouseEnter={() => setHoveredCell(`${likelihood}-${impact}`)}
                      onMouseLeave={() => setHoveredCell(null)}
                      title={`Score: ${cell?.score ?? '-'} | ${cell?.count ?? 0} risk(s)`}
                    >
                      {(cell?.count ?? 0) > 0 && (
                        <div className="relative">
                          <div className="w-3 h-3 bg-white rounded-full border-2 border-gray-800"></div>
                          {(cell?.count ?? 0) > 1 && (
                            <div className="absolute -top-1 -right-1 bg-gray-800 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                              {cell?.count}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </React.Fragment>
            ))}
          </div>
          
          {/* X-axis label */}
          <div className="text-center text-sm font-medium mt-2">
            ← Likelihood →
          </div>
        </div>

        {/* Legend */}
        <div className="w-48 space-y-2">
          <div className="text-xs font-semibold mb-2">Risk Level</div>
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
          <div className="border-t pt-2 mt-2">
            <div className="text-xs font-semibold mb-2">Risk Appetite</div>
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
    </div>
  </div>
    </div>
  )
}

export default HeatMap