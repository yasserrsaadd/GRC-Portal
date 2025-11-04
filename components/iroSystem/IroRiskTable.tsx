import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import { useAlert } from '@/context/alert-context';
import Requests from '@/lib/api';
import { Download, Edit, Eye, Plus, Search, Trash } from 'lucide-react';
import Link from 'next/link';
import type React from 'react';
import { useEffect, useState } from 'react';
import { FaArrowUp } from 'react-icons/fa';
import TableActions from '../auditSystem/tableactions/tableactions';
import { Button } from '../common';
import { Spinner } from "../ui/spinner";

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

// const risks: Risk[] = [
//     {
//       id: 'IM055',
//       event: 'Supplier Labor Rights Violation',
//       likelihood: 1,
//       impact: 5,
//       score: 5,
//       level: 'MEDIUM',
//       appetite: 'within',
//       owner: 'Jane Doe; Compliance Manager',
//       dueDate: '2025-11-15',
//       status: 'PENDING'
//     },
//     {
//       id: 'IM056',
//       event: 'Unauthorized User Access Provisioning',
//       likelihood: 3,
//       impact: 5,
//       score: 15,
//       level: 'HIGH',
//       appetite: 'review',
//       owner: 'John Smith; IT Risk Manager',
//       dueDate: '2025-11-20',
//       status: 'PENDING'
//     },
//     {
//       id: 'IM057',
//       event: 'Carbon Emission Reporting Inaccuracy',
//       likelihood: 5,
//       impact: 5,
//       score: 25,
//       level: 'CRITICAL',
//       appetite: 'outside',
//       owner: 'Sarah Lee; Sustainability Lead',
//       dueDate: '2025-12-01',
//       status: 'PENDING'
//     }
//   ];

const IroRiskTable = () => {
  const { addAlert } = useAlert();

  const [searchTerm, setSearchTerm] = useState<string>('');

  const getLevelColor = (level: RiskLevel): LevelColor => {
    const colors: Record<RiskLevel, LevelColor> = {
      'LOW': { bg: 'bg-color-danger', text: '', border: '' },
      'MEDIUM': { bg: 'bg-bg-danger', text: '', border: '' },
      'HIGH': { bg: 'bg-bg-1', text: '', border: '' },
      'CRITICAL': { bg: 'bg-bg-1', text: '', border: '' }
    };
    return colors[level] || colors['MEDIUM'];
  };


  // Loading and risks state
  const [loading, setLoading] = useState<boolean>(false);
  const [risks, setRisks] = useState<any>([]);


  const getRisks = async () => {

    setLoading(true);
    try {
      const res = await Requests.S3.getAllRisks('');
      console.log("🚀 ~ getRisks ~ res:", res)
      if (res) {
        setRisks(res);
      }
    } catch (er) {
      addAlert({
        title: "An error occurred. Please try again.",
        type: "error",
        duration: 5000,
      });
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    getRisks()
  }, []);


  return (
    <div className="border border-border-strong rounded-lg overflow-hidden shadow-sm">
      <div className="p-4 flex items-center justify-between">
        <Button className=" flex items-center gap-2 px-4 py-2 border border-primary text-primary hover:bg-primary/10 rounded-lg text-sm font-semibold">
          <Download className="w-4 h-4" />
          Export
        </Button>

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

          <Link target='_blank' href={`/grc/integrated-risk/iro-assessment/add-risk-form`} className="flex items-center gap-2 px-4 py-2 bg-primary rounded-lg hover:bg-primary/80 text-sm font-medium text-white">
            <Plus className="w-4 h-4" />
            Add Risk
          </Link>
        </div>
      </div>
      <div className="flex justify-center my-2">
      {
        loading && <Spinner />
      }

      </div>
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
          {risks && risks?.map((risk:any, idx:number) => {
            const levelColors = getLevelColor(risk.level as RiskLevel);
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
                    {risk.level === 'LOW' && (
                      <span className="text-succes text-lg" title="Low risk">&#10003;</span>
                    )}
                    {risk.level === 'MEDIUM' && (
                      <span className="text-warning text-lg" title="Medium risk">&#10003;</span>
                    )}
                    {risk.level === 'HIGH' && (
                      <FaArrowUp className="text-danger" title="High risk" />
                    )}
                    {risk.level === 'CRITICAL' && (
                      <span className="text-danger" title="Critical risk">&#10005;</span>
                    )}
                  </div>
                </TableCell>
                <TableCell>{risk.owner}</TableCell>
                <TableCell>
                  {new Date(risk.dueDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: '2-digit' })}
                </TableCell>
                <TableCell>
                  <span className="inline-flex px-2 py-1 rounded text-xs font-medium items-center gap-1">
                    {risk.level}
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