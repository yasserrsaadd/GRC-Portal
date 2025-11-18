import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useAlert } from '@/context/alert-context';
import Requests from '@/lib/api';
import type { Log, User } from '@/lib/types/timetracking.types';
import { CheckCircle2, ChevronDown, ChevronRight, Download, Eye } from 'lucide-react';
import { useState } from 'react';
import TimesheetReview from './TimesheetReview';

interface TimesheetTableProps {
  logs: Log[];
  setLogs: React.Dispatch<React.SetStateAction<Log[]>>;
  users: User[];
  getUserName: (userId: number) => string;
  getWeekEnding: (dateString: string) => string;
}

interface GroupedEngagement {
  userId: number;
  engagement: string;
  logs: Log[];
  totalHours: number;
  weekStart: string;
  weekEnd: string;
}

function TimesheetTable({ logs, setLogs, users, getUserName, getWeekEnding }: TimesheetTableProps) {
  const { addAlert } = useAlert();
  const [selectedLog, setSelectedLog] = useState<Log | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [nameFilter, setNameFilter] = useState('');
  const [engagementFilter, setEngagementFilter] = useState('');
  const [dateFilter, setDateFilter] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>('');
  const [sortOption, setSortOption] = useState<string>('');
  const [currentPage, setCurrentPage] = useState(1);
  const [isExporting, setIsExporting] = useState(false);
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());
  const logsPerPage = 5;

  const handleReview = (log: Log) => {
    setSelectedLog(log);
    setIsDialogOpen(true);
  };

  const handleApprove = async (id: number) => {
    try {
      await Requests.TimeTracking.approveLog(id);
      addAlert({
        title: 'Log approved',
        type: 'success',
        duration: 5000,
      });
      setLogs(logs.map((log) => (log.id === id ? { ...log, status: 'APPROVED' } : log)));
    } catch (error) {
      addAlert({
        title: 'Error approving log',
        type: 'error',
        duration: 5000,
      });
    }
  };

  const handleLogUpdate = (updatedLog: Log) => {
    setLogs(logs.map((log) => (log.id === updatedLog.id ? updatedLog : log)));
  };

  const toggleRow = (key: string) => {
    const newExpanded = new Set(expandedRows);
    if (newExpanded.has(key)) {
      newExpanded.delete(key);
    } else {
      newExpanded.add(key);
    }
    setExpandedRows(newExpanded);
  };

  const getWeekStart = (dateString: string) => {
    const date = new Date(dateString);
    const day = date.getDay();
    const diff = date.getDate() - day + (day === 0 ? -6 : 1);
    const monday = new Date(date.setDate(diff));
    return monday.toISOString().split('T')[0];
  };

  const getWeekEndFromStart = (weekStart: string) => {
    const date = new Date(weekStart);
    date.setDate(date.getDate() + 6);
    return date.toISOString().split('T')[0];
  };

  const groupEngagements = (logsToGroup: Log[]): GroupedEngagement[] => {
    const groups = new Map<string, GroupedEngagement>();

    logsToGroup.forEach((log) => {
      const key = `${log.created_by}-${log.engagement}`;
      const weekStart = getWeekStart(log.date);

      if (!groups.has(key)) {
        groups.set(key, {
          userId: log.created_by,
          engagement: log.engagement,
          logs: [],
          totalHours: 0,
          weekStart,
          weekEnd: getWeekEndFromStart(weekStart),
        });
      }

      const group = groups.get(key)!;
      group.logs.push(log);
      group.totalHours += parseFloat(log.hours_worked || '0');
    });

    return Array.from(groups.values());
  };

  const getDayName = (dateString: string) => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const date = new Date(dateString);
    return days[date.getDay()];
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const day = date.getDate().toString().padStart(2, '0');
    const month = date.toLocaleString('en-US', { month: 'short' });
    const year = date.getFullYear();
    return `${day} ${month} ${year}`;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'APPROVED':
        return 'text-green-700 bg-green-50 border-green-300';
      case 'PENDING':
        return 'text-amber-700 bg-amber-50 border-amber-300';
      case 'DECLINED':
        return 'text-red-700 bg-red-50 border-red-300';
      default:
        return 'text-gray-700 bg-gray-50 border-gray-300';
    }
  };

  const generateCSV = (logsToExport: Log[]) => {
    if (logsToExport.length === 0) {
      return '';
    }

    const headers = [
      'Team Member',
      'Engagement',
      'Date',
      'Day',
      'Hours Worked',
      'Activity Type',
      'Description',
      'Status',
    ];

    const escapeCSVField = (field: any) => {
      const str = String(field || '');
      if (str.includes(',') || str.includes('"') || str.includes('\n')) {
        return `"${str.replace(/"/g, '""')}"`;
      }
      return str;
    };

    const csvRows = logsToExport.map((log) =>
      [
        getUserName(log.created_by),
        log.engagement || '',
        formatDate(log.date || ''),
        getDayName(log.date || ''),
        log.hours_worked || '',
        log.activity_type || '',
        log.description || '',
        log.status || '',
      ]
        .map(escapeCSVField)
        .join(','),
    );

    return [headers.join(','), ...csvRows].join('\n');
  };

  const handleExport = async () => {
    setIsExporting(true);
    try {
      const csvContent = generateCSV(sortedLogs);

      if (!csvContent) {
        addAlert({
          title: 'No data to export',
          type: 'warning',
          duration: 5000,
        });
        setIsExporting(false);
        return;
      }

      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);

      const date = new Date();
      const fileName = `timesheet_export_${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}.csv`;

      link.setAttribute('href', url);
      link.setAttribute('download', fileName);
      link.style.visibility = 'hidden';

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      addAlert({
        title: 'Export successful',
        type: 'success',
        duration: 5000,
      });
    } catch (error) {
      addAlert({
        title: 'Error exporting logs',
        type: 'error',
        duration: 5000,
      });
    } finally {
      setIsExporting(false);
    }
  };

  // Apply filters
  const filteredLogs = logs.filter((log) => {
    const nameMatch = getUserName(log.created_by).toLowerCase().includes(nameFilter.toLowerCase());
    const engagementMatch = log.engagement.toLowerCase().includes(engagementFilter.toLowerCase());
    const dateMatch = dateFilter
      ? new Date(log.date).toISOString().split('T')[0] === dateFilter
      : true;
    const statusMatch = !statusFilter || statusFilter === 'All' || log.status === statusFilter;
    return nameMatch && engagementMatch && dateMatch && statusMatch;
  });

  // Apply sorting
  const sortedLogs = [...filteredLogs].sort((a, b) => {
    if (!sortOption || sortOption === 'Recent') {
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    }
    const hoursA = parseFloat(a.hours_worked || '0');
    const hoursB = parseFloat(b.hours_worked || '0');
    return sortOption === 'Low to High' ? hoursA - hoursB : hoursB - hoursA;
  });

  const groupedEngagements = groupEngagements(sortedLogs);
  const totalPages = Math.ceil(groupedEngagements.length / logsPerPage);
  const startIndex = (currentPage - 1) * logsPerPage;
  const paginatedGroups = groupedEngagements.slice(startIndex, startIndex + logsPerPage);

  const getPageNumbers = () => {
    const pages = [];
    const startPage = Math.max(1, currentPage - 1);
    const endPage = Math.min(totalPages, currentPage + 1);
    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    return pages;
  };

  return (
    <>
      <div className="p-5 bg-bg-light border border-border rounded-md">
        <div className="mb-6">
          <h3 className="text-primary font-bold text-2xl mb-2">Team Time Overview</h3>
        </div>

        <div className="mb-5 grid grid-cols-1 md:grid-cols-5 gap-3">
          <Input
            placeholder="Filter by team member"
            value={nameFilter}
            onChange={(e) => setNameFilter(e.target.value)}
            className="w-full border-border-main focus-visible:ring-2"
          />
          <Input
            placeholder="Filter by engagement"
            value={engagementFilter}
            onChange={(e) => setEngagementFilter(e.target.value)}
            className="w-full border-border-main focus-visible:ring-2"
          />
          {/* <input
            type="date"
            value={dateFilter || ''}
            onChange={(e) => setDateFilter(e.target.value || null)}
            className="w-full border border-border text-text-muted rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Filter by date"
          /> */}
          <Input
            type="date"
            value={dateFilter || ''}
            onChange={(e) => setDateFilter(e.target.value || null)}
            className="text-text-subtle border-border-main"
          />

          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full border-border-main">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent className="border-border bg-background">
              <SelectItem value="All" className="text-text-muted">
                All Statuses
              </SelectItem>
              <SelectItem value="APPROVED" className="text-text-muted">
                Approved
              </SelectItem>
              <SelectItem value="PENDING" className="text-text-muted">
                Pending
              </SelectItem>
              <SelectItem value="DECLINED" className="text-text-muted">
                Declined
              </SelectItem>
            </SelectContent>
          </Select>
          <Select value={sortOption} onValueChange={setSortOption}>
            <SelectTrigger className="w-full border-border-main">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent className="border-border bg-background">
              <SelectItem value="Recent" className="text-text-muted">
                Most Recent
              </SelectItem>
              <SelectItem value="High to Low" className="text-text-muted">
                Hours: High to Low
              </SelectItem>
              <SelectItem value="Low to High" className="text-text-muted">
                Hours: Low to High
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="border border-border rounded-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-active-overlay/40 border-b border-border">
                  <th className="py-4 px-4 text-left font-semibold text-sm w-12"></th>
                  <th className="py-4 px-6 text-left font-semibold text-sm text-text-muted">
                    Team Member
                  </th>
                  <th className="py-4 px-6 text-left font-semibold text-sm text-text-muted">
                    Engagement
                  </th>
                  <th className="py-4 px-6 text-left font-semibold text-sm text-text-muted">
                    Week Start
                  </th>
                  <th className="py-4 px-6 text-left font-semibold text-sm text-text-muted">
                    Week End
                  </th>
                  <th className="py-4 px-6 text-left font-semibold text-sm text-text-muted">
                    Total Hours
                  </th>
                </tr>
              </thead>
              <tbody>
                {paginatedGroups.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center py-16">
                      <div className="flex flex-col items-center gap-3">
                        <p className="font-semibold text-lg text-text-muted">
                          No timesheet entries found
                        </p>
                        <p className="text-sm text-text-muted">Try adjusting your filters</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  paginatedGroups.map((group, index) => {
                    const rowKey = `${group.userId}-${group.engagement}`;
                    const isExpanded = expandedRows.has(rowKey);
                    const sortedGroupLogs = [...group.logs].sort(
                      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
                    );

                    return (
                      <>
                        <tr
                          key={rowKey}
                          onClick={() => toggleRow(rowKey)}
                          className={`cursor-pointer transition-all hover:bg-accent ${
                            isExpanded ? 'bg-accent' : ''
                          } ${index === paginatedGroups.length - 1 && !isExpanded ? '' : 'border-b border-border'}`}
                        >
                          <td className="py-4 px-4">
                            {isExpanded ? (
                              <ChevronDown className="w-5 h-5 text-primary transition-transform" />
                            ) : (
                              <ChevronRight className="w-5 h-5 text-text-muted transition-transform" />
                            )}
                          </td>
                          <td className="py-4 px-6 font-medium text-text-muted">
                            {getUserName(group.userId)}
                          </td>
                          <td className="py-4 px-6 text-text-muted max-w-[230px]">
                            {group.engagement}
                          </td>
                          <td className="py-4 px-6 text-text-muted">
                            {formatDate(group.weekStart)}
                          </td>
                          <td className="py-4 px-6 text-text-muted">{formatDate(group.weekEnd)}</td>
                          <td className="py-4 px-6 text-text-muted">
                            <span className="text-center">{group.totalHours.toFixed(1)}</span>
                          </td>
                        </tr>

                        {isExpanded && (
                          <tr className="bg-background">
                            <td colSpan={6} className="p-0">
                              <div className="p-4">
                                <div className=" rounded-lg border border-border overflow-hidden">
                                  <table className="w-full">
                                    <thead>
                                      <tr className="bg-active-overlay/40 border-b border-border">
                                        <th className="py-3 px-4 text-center text-text-muted font-semibold text-sm">
                                          Hours
                                        </th>
                                        <th className="py-3 px-4 text-center text-text-muted font-semibold text-sm">
                                          Day
                                        </th>
                                        <th className="py-3 px-4 text-center text-text-muted font-semibold text-sm">
                                          Date
                                        </th>
                                        <th className="py-3 px-4 text-center text-text-muted font-semibold text-sm">
                                          Activity Type
                                        </th>
                                        <th className="py-3 px-4 text-center text-text-muted font-semibold text-sm">
                                          Status
                                        </th>
                                        <th className="py-3 px-4 text-center text-text-muted font-semibold text-sm">
                                          Actions
                                        </th>
                                      </tr>
                                    </thead>
                                    <tbody>
                                      {sortedGroupLogs.map((log, logIndex) => (
                                        <tr
                                          key={log.id}
                                          className={`hover:bg-active-overlay/20 transition-colors ${
                                            logIndex === sortedGroupLogs.length - 1
                                              ? ''
                                              : 'border-b border-border'
                                          }`}
                                        >
                                          <td className="py-3 px-4 text-center font-semibold text-text-muted">
                                            {parseFloat(log.hours_worked || '0').toFixed(1)}
                                          </td>
                                          <td className="py-3 px-4 text-center text-text-muted">
                                            {getDayName(log.date)}
                                          </td>
                                          <td className="py-3 px-4 text-center text-text-muted">
                                            {formatDate(log.date)}
                                          </td>
                                          <td className="py-3 px-4 text-center text-text-muted">
                                            {log.activity_type || 'N/A'}
                                          </td>
                                          <td className="py-3 px-4 text-center">
                                            <span
                                              className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusColor(log.status)}`}
                                            >
                                              {log.status}
                                            </span>
                                          </td>
                                          <td className="py-3 px-4 text-center">
                                            <div className="flex gap-2 justify-center">
                                              <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={(e) => {
                                                  e.stopPropagation();
                                                  handleReview(log);
                                                }}
                                                className="flex items-center gap-1.5 border-primary text-primary bg-transparent hover:text-primary hover:bg-transparent transition-all text-xs h-8 hover:translate-y-0.5"
                                              >
                                                <Eye className="w-3.5 h-3.5" />
                                                Review
                                              </Button>
                                              {log.status === 'PENDING' && (
                                                <Button
                                                  variant="default"
                                                  size="sm"
                                                  onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleApprove(log.id);
                                                  }}
                                                  className="flex items-center gap-1.5 text-white transition-all text-xs h-8 hover:translate-y-0.5"
                                                >
                                                  <CheckCircle2 className="w-3.5 h-3.5" />
                                                  Approve
                                                </Button>
                                              )}
                                            </div>
                                          </td>
                                        </tr>
                                      ))}
                                    </tbody>
                                  </table>
                                </div>
                              </div>
                            </td>
                          </tr>
                        )}
                      </>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex justify-between items-center mt-5">
          <Button
            variant="outline"
            onClick={handleExport}
            disabled={isExporting}
            className="flex items-center gap-2 text-primary border-primary bg-transparent hover:text-primary transition-all hover:translate-y-0.5 hover:bg-transparent"
          >
            <Download className="w-4 h-4" />
            {isExporting ? 'Exporting...' : 'Export CSV'}
          </Button>
          <div className="ml-auto">
            <Pagination className="text-text-muted">
              <PaginationContent>
                <PaginationItem className="cursor-pointer">
                  <PaginationPrevious
                    onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                    className={currentPage === 1 ? 'pointer-events-none opacity-50' : ''}
                  />
                </PaginationItem>
                {getPageNumbers().map((page) => (
                  <PaginationItem key={page}>
                    <PaginationLink
                      onClick={() => setCurrentPage(page)}
                      isActive={currentPage === page}
                      className={`cursor-pointer ${
                        currentPage === page
                          ? 'bg-primary text-white hover:bg-primary/90 hover:text-white'
                          : ''
                      }`}
                    >
                      {page}
                    </PaginationLink>
                  </PaginationItem>
                ))}
                <PaginationItem className="cursor-pointer">
                  <PaginationNext
                    onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                    className={currentPage === totalPages ? 'pointer-events-none opacity-50' : ''}
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </div>
        </div>
      </div>

      {/* <TimesheetReviewDialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        log={selectedLog}
        logs={logs}
        getUserName={getUserName}
        getWeekEnding={getWeekEnding}
        onLogUpdate={handleLogUpdate}
      /> */}

      <TimesheetReview
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        log={selectedLog}
        getUserName={getUserName}
        getWeekEnding={getWeekEnding}
        onLogUpdate={handleLogUpdate}
      />
    </>
  );
}

export default TimesheetTable;
