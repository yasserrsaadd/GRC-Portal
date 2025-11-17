'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Spinner } from "@/components/ui/spinner";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { AIIcon } from '@/public/assets/icons';
import Cookies from 'js-cookie';
import { ArrowDown, ArrowUp, ArrowUpDown, Search } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { AiOutlineDownload } from 'react-icons/ai';
import { GrView } from 'react-icons/gr';
import { useStratigyContext } from '../context';
import AddInitiativePopUp from './AddInitiativePopUp';

// Status Colors
const statusColors = {
  'On Track': { bg: 'bg-green-100', text: 'text-green-800', hover: 'hover:bg-green-100' },
  'At Risk': { bg: 'bg-red-100', text: 'text-red-800', hover: 'hover:bg-red-100' },
  'Ahead': { bg: 'bg-blue-100', text: 'text-blue-800', hover: 'hover:bg-blue-100' },
  Active: { bg: 'bg-green-100', text: 'text-green-800', hover: 'hover:bg-green-100' },
  Pending: { bg: 'bg-yellow-100', text: 'text-yellow-800', hover: 'hover:bg-yellow-100' },
  Inactive: { bg: 'bg-gray-100', text: 'text-gray-800', hover: 'hover:bg-gray-100' }
};

function TableHeaderCell({ children, sorted, reversed, onSort }) {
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

function filterData(Data, search) {
  const query = search.toLowerCase().trim();
  return Data.filter((item) =>
    Object.values(item).some((value) =>
      typeof value === 'string' && value.toLowerCase().includes(query)
    )
  );
}

function sortData(Data, payload) {
  const { sortBy, reversed, search } = payload;

  if (!sortBy) {
    return filterData(Data, search);
  }

  return filterData(
    [...Data].sort((a, b) => {
      if (reversed) {
        return (typeof b[sortBy] == 'number' ? b[sortBy] > a[sortBy] : b[sortBy].localeCompare(a[sortBy]));
      }
      return (typeof a[sortBy] == 'number' ? a[sortBy] > b[sortBy] : a[sortBy].localeCompare(b[sortBy]));
    }),
    search
  );
}

export default function InitiativeTable() {
  const router = useRouter();
  const { Data, setData } = useStratigyContext();
  const [opened, setOpened] = useState(false);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState(null);
  const [loading, setLoading] = useState(false);
  const [reverseSortDirection, setReverseSortDirection] = useState(false);

  const [sortedData, setSortedData] = useState(Data);

  const setSorting = (field) => {
    const reversed = field === sortBy ? !reverseSortDirection : false;
    setReverseSortDirection(reversed);
    setSortBy(field);
    setSortedData(sortData(Data, { sortBy: field, reversed, search }));
  };

  const handleSearchChange = (event) => {
    const { value } = event.target;
    setSearch(value);
    setSortedData(sortData(Data, { sortBy, reversed: reverseSortDirection, search: value }));
  };

  const rows = sortedData?.map((row, idx) => (
    <TableRow key={`${row?.id}-${idx}`} className="hover:bg-muted transition-all border-border-main">
      {/* Initiative Column */}
      <TableCell className="py-6">
        <div className="flex flex-col gap-1">
          <span className="font-medium">{row?.name}</span>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>
              {row?.tasks?.completed || '18'}/{row?.tasks?.total || '24'} tasks completed
            </span>
            {row?.tasks?.overdue > 0 && (
              <Badge variant="destructive" className="text-xs">
                {row?.tasks?.overdue || '2'} overdue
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
                ? row.budget.toLocaleString()
                : `${((row?.budget?.allocated ?? 0) / (row?.budget?.total ?? 1) * 100).toFixed(2)}% of €${row?.budget?.total?.toLocaleString() || 0}`
            }
          </span>
        </div>
      </TableCell>

      {/* Owner Column */}
      <TableCell className="py-6">
        <span>{'-' || row?.owner?.name}</span>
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

  const GeneratewithAI = async () => {
    const token = Cookies.get("level_user_token");
    if (!token) {
      throw new Error("Token not found");
    }
    const body = {
      "processor": "strategy_management_strategies",
      "resources": {
        "org_info": {
          "company_name": "test comp",
          "annual_revenue_total": 1000
        },
        "recent_data": Data
      }
    }
    try {
      setLoading(true)
      const response = await fetch(
        "https://gen-ai0-staging.azurewebsites.net/process_request",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(body),
        }
      );

      const data = await response.json();
      setData(data?.ai_response?.strategies)
      setSortedData(data?.ai_response?.strategies)
      console.log(data);

    } catch (error) {
      setLoading(false)
      console.error("[handleEnhanceAnswer] Error fetching AI response:", error);
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col gap-4 w-full h-fit bg-background p-4 rounded-xl">
      {/* Search Input */}
      <div className='flex items-center gap-3'>
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground " />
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

      <div className='flex justify-between items-center'>
        <h1 className='font-inter font-semibold text-lg'>Strategy Initiative</h1>
        <div className='flex gap-3'>
          <Button
            className="bg-gradient-to-r from-[#2C5A8C] via-[#1C889C] to-[#13B1A8] text-white hover:opacity-90"
            onClick={GeneratewithAI}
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
        <div className="bg-background border-2 border-border-main p-4 rounded-2xl">
          <ScrollArea className="w-full">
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
          </ScrollArea>
        </div>
      )}

      <AddInitiativePopUp opened={opened} close={() => setOpened(false)} />
    </div>
  );
}
