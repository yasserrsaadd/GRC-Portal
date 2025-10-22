import { Edit, Eye, Trash } from 'lucide-react';
import TableActions from '../auditSystem/tableactions/tableactions';

import {
    Table,
    TableBody,
    TableCell,
    TableFooter,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table";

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

const IroRiskTable = () => {

  const getLevelColor = (level: RiskLevel): LevelColor => {
    const colors: Record<RiskLevel, LevelColor> = {
      'LOW': { bg: 'bg-color-danger', text: '', border: '' },
      'MEDIUM': { bg: 'bg-bg-danger', text: '', border: '' },
      'HIGH': { bg: 'bg-bg-1', text: '', border: '' },
      'CRITICAL': { bg: 'bg-bg-1', text: '', border: '' }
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
  return (
    <div className="border border-border-strong rounded-lg overflow-hidden shadow-sm">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[110px]">Risk ID</TableHead>
            <TableHead>Event</TableHead>
            <TableHead className="text-center">L</TableHead>
            <TableHead className="text-center">I</TableHead>
            <TableHead className="text-center">Score</TableHead>
            <TableHead>Risk Level</TableHead>
            <TableHead>Risk Owner</TableHead>
            <TableHead>Due Date</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-center">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {risks.map((risk, idx) => {
            const levelColors = getLevelColor(risk.level as RiskLevel);
            const appetiteInfo = getAppetiteIcon(risk.appetite as RiskAppetite);

            return (
              <TableRow key={risk.id || idx}>
                <TableCell className="font-medium">{risk.id}</TableCell>
                <TableCell>{risk.event}</TableCell>
                <TableCell className="text-center">{risk.likelihood}</TableCell>
                <TableCell className="text-center">{risk.impact}</TableCell>
                <TableCell className="text-center">
                  <div className="inline-flex items-center gap-1">
                    <span className="text-lg font-bold">{risk.score}</span>
                  </div>
                </TableCell>
                <TableCell>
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
                </TableCell>
                <TableCell>{risk.owner}</TableCell>
                <TableCell>
                  {new Date(risk.dueDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: '2-digit' })}
                </TableCell>
                <TableCell>
                  <span className="inline-flex px-2 py-1 rounded text-xs font-medium">
                    {risk.status}
                  </span>
                </TableCell>
                <TableCell className="text-center">
                  <TableActions
                    actions={[
                      { label: <><Eye /> View</>, onClick: () => console.log("View", risk.id) },
                      { label: <><Edit /> Edit</>, onClick: () => console.log("Edit", risk.id) },
                      { label: <><Trash className="text-danger" /> Delete</>, onClick: () => console.log("Delete", risk.id) }
                    ]}
                  />
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
        {risks.length === 0 && (
          <TableFooter>
            <TableRow>
              <TableCell colSpan={10}>
                <div className="text-center py-12">
                  <p>No risks found.</p>
                </div>
              </TableCell>
            </TableRow>
          </TableFooter>
        )}
      </Table>
    </div>
  )
}

export default IroRiskTable