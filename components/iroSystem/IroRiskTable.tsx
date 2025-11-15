import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useAlert } from '@/context/alert-context';
import Requests from '@/lib/api';
import { IRiskResponse } from '@/lib/types/integrated-risk-iro.types';
import { Check, Download, Edit, Eye, Plus, Search, Trash, X } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type React from 'react';
import { useEffect, useState } from 'react';
import { PiWarningOctagonLight } from 'react-icons/pi';
import TableActions from '../auditSystem/tableactions/tableactions';
import { Button } from '../common';
import { Badge } from '../ui/badge';
import { Spinner } from '../ui/spinner';

const badgeColors = [
  {
    level: 'low',
    bg: 'bg-success-muted/40',
    text: 'text-success',
    dot: 'bg-success',
    icon: <Check className="text-success" />,
  },
  {
    level: 'medium',
    bg: 'bg-warning-muted/40',
    text: 'text-warning-muted',
    dot: 'bg-warning-muted',
    icon: <Check className="text-success" />,
  },
  {
    level: 'high',
    bg: 'bg-warning-hover/30',
    text: 'text-warning',
    dot: 'bg-warning',
    icon: <PiWarningOctagonLight className="text-warning text-2xl" />,
  },
  {
    level: 'critical',
    bg: 'bg-danger-muted/50',
    text: 'text-danger',
    dot: 'bg-danger',
    icon: <X className="text-danger" />,
  },
];
const IroRiskTable = () => {
  const { addAlert } = useAlert();
  const [searchTerm, setSearchTerm] = useState<string>('');
  const router = useRouter();

  const tableActions = (riskId: string) => [
    {
      label: (
        <>
          <Eye className="text-success" /> View
        </>
      ),
      onClick: () => router.push(`/grc/integrated-risk/iro-assessment/${riskId}?type=view`),
    },
    {
      label: (
        <>
          <Edit className="text-primary" /> Edit
        </>
      ),
      onClick: () => router.push(`/grc/integrated-risk/iro-assessment/${riskId}?type=edit`),
    },
    {
      label: (
        <>
          <Trash className="text-danger" /> Delete
        </>
      ),
      onClick: () => handleDelete(riskId),
    },
  ];

  const handleDelete = async (riskId: string) => {
    try {
      // const res: any = await Requests.S3.deleteRisk(riskId);

      // if (res.status === 200) {
      //   addAlert({
      //     title: 'Risk deleted successfully',
      //     type: 'success',
      //     duration: 5000,
      //   });
      // }

      console.log('deleted')
      getRisks();
    } catch (error) {
      addAlert({
        title: 'Failed to delete risk',
        type: 'error',
        duration: 5000,
      });
    }
  };

  // Loading and risks state
  const [loading, setLoading] = useState<boolean>(false);
  const [risks, setRisks] = useState<IRiskResponse[]>([]);

  const getRisks = async () => {
    setLoading(true);
    try {
      const res = await Requests.S3.getAllRisks('');
      console.log('🚀 ~ getRisks ~ res:', res);
      if (res) {
        setRisks(res);
      }
    } catch (er) {
      addAlert({
        title: 'An error occurred. Please try again.',
        type: 'error',
        duration: 5000,
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getRisks();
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

          <Link
            href={`/grc/integrated-risk/iro-assessment/add-risk-form`}
            className="flex items-center gap-2 px-4 py-2 bg-primary rounded-lg hover:bg-primary/80 text-sm font-medium text-white"
          >
            <Plus className="w-4 h-4" />
            Add Risk
          </Link>
        </div>
      </div>
      <div className="flex justify-center my-2">{loading && <Spinner />}</div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[110px]">Risk ID</TableHead>
            <TableHead className="text-center">Event</TableHead>
            <TableHead className="text-center">L</TableHead>
            <TableHead className="text-center">I</TableHead>
            <TableHead className="text-center">Score</TableHead>
            <TableHead className="text-center">Risk Level</TableHead>
            <TableHead className="text-center">Risk Owner</TableHead>
            <TableHead>Due Date</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-center">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {risks &&
            risks?.map((risk: IRiskResponse, idx: number) => {
              return (
                <TableRow key={risk.code || risk.id || idx}>
                  <TableCell className="font-medium">{risk?.code}</TableCell>
                  <TableCell className="max-w-[200px] whitespace-normal break-words text-center">
                    {risk?.riskTitle}
                  </TableCell>
                  <TableCell className="text-center">{risk?.riskLikelihood}</TableCell>
                  <TableCell className="text-center">{risk?.riskImpact}</TableCell>
                  <TableCell className="text-center">
                    <div className="inline-flex items-center gap-1">
                      <span className="text-lg font-bold">
                        {risk?.riskScore || '-'}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <RiskScoreBadge level={risk.riskLevel || 'low'} index={idx} />
                  </TableCell>
                  <TableCell>{risk.riskOwner}</TableCell>
                  <TableCell>
                    {risk.createdAt ? new Date(risk.createdAt).toLocaleDateString('en-GB', {
                      day: '2-digit',
                      month: 'short',
                      year: '2-digit',
                    }) : '-'}
                  </TableCell>
                  <TableCell>
                    <Badge
                      className={`${risk.riskStatus?.toLowerCase() === 'active' ? '!bg-success/30 text-success ' : risk.riskStatus?.toLowerCase() === 'pending' ? '!bg-warning/30 text-warning ' : risk.riskStatus?.toLowerCase() === 'closed' ? '!bg-primary/30 text-primary ' : ''}`}
                    >
                      {risk.riskStatus || '-'}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-center">
                    <TableActions actions={tableActions(risk.id || '')} />
                  </TableCell>
                </TableRow>
              );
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
  );
};

export default IroRiskTable;

const RiskScoreBadge = ({ level, index }: { level: string; index: number }) => {
  const color = badgeColors.filter((color) => color.level === level.toLowerCase())[0] || badgeColors[0];
  return (
    <div className="flex items-center gap-2 justify-between">
      <Badge
        className={`flex items-center gap-2 px-4 py-1.5 rounded-full border-0 text-xs font-semibold uppercase ${color.bg} ${color.text}`}
        key={index}
      >
        <div className={`w-2 h-2 rounded-full ${color.dot}`} />
        {level}
      </Badge>
      <span>{color.icon}</span>
    </div>
  );
};
