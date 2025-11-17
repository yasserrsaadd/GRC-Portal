'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Spinner } from "@/components/ui/spinner";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useAlert } from '@/context/alert-context';
import Requests from '@/lib/api';
import { AIIcon } from '@/public/assets/icons';
import { ArrowDown, ArrowUp, ArrowUpDown, Search } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { AiOutlineDownload } from 'react-icons/ai';
import { GrView } from 'react-icons/gr';
import type { Initiative, InitiativeStatus } from '@/lib/types';
import { useStrategyContext } from '../context';
import AddInitiativePopUp from './AddInitiativePopUp';

// Status color configuration
const statusColors: Record<InitiativeStatus, { bg: string; text: string; hover: string }> = {
  'On Track': { bg: 'bg-green-100', text: 'text-green-800', hover: 'hover:bg-green-100' },
  'At Risk': { bg: 'bg-red-100', text: 'text-red-800', hover: 'hover:bg-red-100' },
  'Ahead': { bg: 'bg-blue-100', text: 'text-blue-800', hover: 'hover:bg-blue-100' },
  'Active': { bg: 'bg-green-100', text: 'text-green-800', hover: 'hover:bg-green-100' },
  'Pending': { bg: 'bg-yellow-100', text: 'text-yellow-800', hover: 'hover:bg-yellow-100' },
  'Inactive': { bg: 'bg-gray-100', text: 'text-gray-800', hover: 'hover:bg-gray-100' }
};

interface TableHeaderCellProps {
  children: React.ReactNode;
  sorted?: boolean;
  reversed?: boolean;
  onSort?: () => void;
}

function TableHeaderCell({ children, sorted, reversed, onSort }: TableHeaderCellProps) {
  const Icon = sorted ? (reversed ? ArrowUp : ArrowDown) : ArrowUpDown;
  return (
    <TableHead className="py-4">
      <Button
        variant="ghost"
        onClick={onSort}
        className="w-full justify-between hover:bg-transparent p-0 h-auto font-medium"
      >
        <span className="text-sm font-medium">{children}</span>
        {onSort && <Icon className="ml-2 h-4 w-4" />}
      </Button>
    </TableHead>
  );
}

function filterData(data: Initiative[], search: string): Initiative[] {
  const query = search.toLowerCase().trim();
  return data.filter((item) =>
    Object.values(item).some((value) =>
      typeof value === 'string' && value.toLowerCase().includes(query)
    )
  );
}

interface SortPayload {
  sortBy: keyof Initiative | null;
  reversed: boolean;
  search: string;
}

function sortData(data: Initiative[], payload: SortPayload): Initiative[] {
  const { sortBy, reversed, search } = payload;

  if (!sortBy) {
    return filterData(data, search);
  }

  return filterData(
    [...data].sort((a, b) => {
      const aValue = a[sortBy];
      const bValue = b[sortBy];

      if (reversed) {
        return typeof bValue === 'number' && typeof aValue === 'number'
          ? bValue - aValue
          : String(bValue).localeCompare(String(aValue));
      }
      return typeof aValue === 'number' && typeof bValue === 'number'
        ? aValue - bValue
        : String(aValue).localeCompare(String(bValue));
    }),
    search
  );
}

export default function InitiativeTable() {
  const router = useRouter();
  const { data, setData } = useStrategyContext();
  const { addAlert } = useAlert();
  const [opened, setOpened] = useState(false);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<keyof Initiative | null>(null);
  const [loading, setLoading] = useState(false);
  const [reverseSortDirection, setReverseSortDirection] = useState(false);
  const [sortedData, setSortedData] = useState<Initiative[]>(data);

  const setSorting = (field: keyof Initiative) => {
    const reversed = field === sortBy ? !reverseSortDirection : false;
    setReverseSortDirection(reversed);
    setSortBy(field);
    setSortedData(sortData(data, { sortBy: field, reversed, search }));
  };

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    setSearch(value);
    setSortedData(sortData(data, { sortBy, reversed: reverseSortDirection, search: value }));
  };

  const rows = sortedData?.map((row, idx) => (
    <TableRow key={`${row?.id}-${idx}`} className="hover:bg-muted transition-all border-border-main">
      {/* Initiative Column */}
      <TableCell className="py-6">
        <div className="flex flex-col gap-1">
          <span className="font-medium">{row?.name}</span>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>
              {row?.tasks?.completed || 0}/{row?.tasks?.total || 0} tasks completed
            </span>
            {row?.tasks?.overdue > 0 && (
              <Badge variant="destructive" className="text-xs">
                {row?.tasks?.overdue} overdue
              </Badge>
            )}
          </div>
        </div>
      </TableCell>

      {/* Objective Column */}
      <TableCell className="py-6">
        <div className="flex flex-col gap-1">
          <span>{row?.objective}</span>
          <span className="text-xs text-muted-foreground">
            {row?.risks_and_challenges || row?.lastUpdated}
          </span>
        </div>
      </TableCell>

      {/* Status Column */}
      <TableCell className="py-6">
        <Badge
          variant="secondary"
          className={`px-3 py-1 ${statusColors[row?.status]?.bg || 'bg-gray-100'} ${statusColors[row?.status]?.text || 'text-gray-800'} ${statusColors[row?.status]?.hover || 'hover:bg-gray-100'}`}
        >
          {row.status}
        </Badge>
      </TableCell>

      {/* Progress Column */}
      <TableCell className="py-6">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <Progress
              className="w-full max-w-xs h-2"
              value={row?.progress}
            />
            <span className="text-sm">{row?.progress}%</span>
          </div>
          <span className="text-xs text-muted-foreground">
            Budget: €{
              row?.budget
                ? `${((row.budget.allocated / row.budget.total) * 100).toFixed(0)}% of €${row.budget.total.toLocaleString()}`
                : '0'
            }
          </span>
        </div>
      </TableCell>

      {/* Owner Column */}
      <TableCell className="py-6">
        <span>{row?.owner?.name || '-'}</span>
      </TableCell>

      {/* Due Date Column */}
      <TableCell className="py-6">
        <span>{row?.end_date || row?.dueDate}</span>
      </TableCell>

      {/* Actions Column */}
      <TableCell className="py-6">
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.push(`/strategy-management/details?id=${encodeURIComponent(row.id || row.name)}`)}
          >
            <GrView size={20} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            disabled
          >
            <AiOutlineDownload size={20} />
          </Button>
        </div>
      </TableCell>
    </TableRow>
  ));

  const generateWithAI = async () => {
    const payload = {
      processor: "strategy_management_strategies",
      resources: {
        org_info: {
          company_name: "test comp",
          annual_revenue_total: 1000
        },
        recent_data: data
      }
    };

    try {
      setLoading(true);
      const response = await Requests.GenAI.generateStrategies(payload);

      if (response?.ai_response?.strategies) {
        setData(response.ai_response.strategies);
        setSortedData(response.ai_response.strategies);
        addAlert({
          type: 'success',
          title: 'Success',
          description: 'Strategies generated successfully!',
          duration: 3000
        });
      }
    } catch (error) {
      console.error("[GeneratewithAI] Error:", error);
      addAlert({
        type: 'error',
        title: 'Error',
        description: 'Failed to generate strategies. Please try again.',
        duration: 5000
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-4 w-full h-fit bg-background p-4 rounded-xl">
      {/* Search and Filter Controls */}
      <div className='flex items-center gap-3'>
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            className="pl-10 bg-background border border-border-main w-full"
            placeholder="Search initiatives..."
            value={search}
            onChange={handleSearchChange}
            disabled={loading}
          />
        </div>
        <Select defaultValue="all" disabled={loading}>
          <SelectTrigger className="w-[200px] border-border-main">
            <SelectValue placeholder="All Initiatives" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Initiatives</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Header with Actions */}
      <div className='flex justify-between items-center'>
        <h1 className='font-inter font-semibold text-lg'>Strategy Initiative</h1>
        <div className='flex gap-3'>
          <Button
            className="bg-gradient-to-r from-[#2C5A8C] via-[#1C889C] to-[#13B1A8] text-white hover:opacity-90"
            onClick={generateWithAI}
            disabled={loading}
          >
            <AIIcon className="me-2" />
            Generate with AI
          </Button>
          <Button
            disabled={loading}
            onClick={() => setOpened(true)}
          >
            + New Initiative
          </Button>
        </div>
      </div>

      {/* Table Container */}
      {loading ? (
        <div className="flex justify-center items-center py-8">
          <Spinner className="size-8" />
        </div>
      ) : (
        <div className="bg-background border-2 border-border-main p-4 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto w-full">
            <Table className="min-w-[1271px]">
              <TableHeader>
                <TableRow className='border-border-main'>
                  <TableHeaderCell
                    sorted={sortBy === 'name'}
                    reversed={reverseSortDirection}
                    onSort={() => setSorting('name')}
                  >
                    Initiative
                  </TableHeaderCell>
                  <TableHeaderCell
                    sorted={sortBy === 'objective'}
                    reversed={reverseSortDirection}
                    onSort={() => setSorting('objective')}
                  >
                    Objective
                  </TableHeaderCell>
                  <TableHeaderCell
                    sorted={sortBy === 'status'}
                    reversed={reverseSortDirection}
                    onSort={() => setSorting('status')}
                  >
                    Status
                  </TableHeaderCell>
                  <TableHeaderCell
                    sorted={sortBy === 'progress'}
                    reversed={reverseSortDirection}
                    onSort={() => setSorting('progress')}
                  >
                    Progress
                  </TableHeaderCell>
                  <TableHeaderCell
                    sorted={sortBy === 'owner'}
                    reversed={reverseSortDirection}
                    onSort={() => setSorting('owner')}
                  >
                    Owner
                  </TableHeaderCell>
                  <TableHeaderCell
                    sorted={sortBy === 'dueDate'}
                    reversed={reverseSortDirection}
                    onSort={() => setSorting('dueDate')}
                  >
                    Due Date
                  </TableHeaderCell>
                  <TableHead className="text-center">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.length > 0 ? (
                  rows
                ) : (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                      No initiatives found
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </div>
      )}

      <AddInitiativePopUp opened={opened} close={() => setOpened(false)} />
    </div>
  );
}
