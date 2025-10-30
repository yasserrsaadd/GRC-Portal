import { CheckCircle2, Download, Eye } from 'lucide-react';
import { useState } from 'react';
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useAlert } from '@/context/alert-context';
import Requests from '@/lib/api';
import type { Log, User } from '@/lib/types/timetracking.types';
import TimesheetReviewDialog from './TimesheetReviewDialog';
import { SELECT_CONTENT_CLASS, SELECT_ITEM_CLASS } from './timeTrackingStyles';

interface TimesheetTableProps {
  logs: Log[];
  setLogs: React.Dispatch<React.SetStateAction<Log[]>>;
  users: User[];
  getUserName: (userId: number) => string;
  getWeekEnding: (dateString: string) => string;
}

function TimesheetTable({ logs, setLogs, getUserName, getWeekEnding }: TimesheetTableProps) {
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
  const logsPerPage = 10;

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

  //CSV generation to export
  const generateCSV = (logsToExport: Log[]) => {
    if (logsToExport.length === 0) {
      return '';
    }

    const headers = [
      'ID',
      'Date',
      'Engagement',
      'Activity Type',
      'Hours Worked',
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
        log.id,
        formatDate(log.date || ''),
        log.engagement || '',
        log.activity_type || '',
        log.hours_worked || '',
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

      // Generate filename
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

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'APPROVED':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'PENDING':
        return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'DECLINED':
        return 'text-red-600 bg-red-50 border-red-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const day = date.getDate().toString().padStart(2, '0');
    const month = date.toLocaleString('en-US', { month: 'short' });
    const year = date.getFullYear();
    return `${day} ${month} ${year}`;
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

  // Pagination
  const totalPages = Math.ceil(sortedLogs.length / logsPerPage);
  const startIndex = (currentPage - 1) * logsPerPage;
  const paginatedLogs = sortedLogs.slice(startIndex, startIndex + logsPerPage);

  // Generate page numbers
  const getPageNumbers = () => {
    const pages = [];
    const startPage = Math.max(1, currentPage - 1);
    const endPage = Math.min(totalPages, currentPage + 1);
    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    return pages;
  };

  const formatHours = (hoursWorked: string) => {
    const hours = parseFloat(hoursWorked || '0');
    return hours.toFixed(1);
  };

  return (
    <>
      <div className="p-5 bg-bg-light rounded-md border border-border-muted">
        <h3 className="text-primary font-bold text-xl mb-5">Team Time Overview</h3>
        <div className="mb-4 grid grid-cols-1 md:grid-cols-5 gap-4">
          <Input
            placeholder="Filter by team member"
            value={nameFilter}
            onChange={(e) => setNameFilter(e.target.value)}
            className="w-full border-border-muted focus-visible:ring-0"
          />
          <Input
            placeholder="Filter by engagement"
            value={engagementFilter}
            onChange={(e) => setEngagementFilter(e.target.value)}
            className="w-full focus-visible:ring-0 border-border-muted"
          />
          <input
            type="date"
            value={dateFilter || ''}
            onChange={(e) => setDateFilter(e.target.value || null)}
            className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none text-text-subtle border-border-muted"
            placeholder="Filter by date"
          />
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full border-border-muted text-text-subtle">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent className={SELECT_CONTENT_CLASS}>
              <SelectItem value="All" className={SELECT_ITEM_CLASS}>
                All
              </SelectItem>
              <SelectItem value="APPROVED" className={SELECT_ITEM_CLASS}>
                Approved
              </SelectItem>
              <SelectItem value="PENDING" className={SELECT_ITEM_CLASS}>
                Pending
              </SelectItem>
              <SelectItem value="DECLINED" className={SELECT_ITEM_CLASS}>
                Declined
              </SelectItem>
            </SelectContent>
          </Select>
          <Select value={sortOption} onValueChange={setSortOption}>
            <SelectTrigger className="w-full border-border-muted text-text-subtle">
              <SelectValue placeholder="Sort by hours" />
            </SelectTrigger>
            <SelectContent className={SELECT_CONTENT_CLASS}>
              <SelectItem value="Recent" className={SELECT_ITEM_CLASS}>
                Recent
              </SelectItem>
              <SelectItem value="High to Low" className={SELECT_ITEM_CLASS}>
                High to Low
              </SelectItem>
              <SelectItem value="Low to High" className={SELECT_ITEM_CLASS}>
                Low to High
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="border border-border-muted rounded-md overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50 dark:bg-transparent border-border-muted text-text-subtle">
                <TableHead className="font-semibold py-4 text-center">Team Member</TableHead>
                <TableHead className="font-semibold py-4 text-center">Engagement</TableHead>
                <TableHead className="font-semibold py-4 text-center">Date</TableHead>
                <TableHead className="font-semibold py-4 text-center">Week Ending</TableHead>
                <TableHead className="font-semibold py-4 text-center">Total Hours</TableHead>
                <TableHead className="font-semibold py-4 text-center">Status</TableHead>
                <TableHead className="font-semibold py-4 text-center">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedLogs.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center text-gray-500 py-8">
                    No timesheet entries found
                  </TableCell>
                </TableRow>
              ) : (
                paginatedLogs.map((log) => (
                  <TableRow
                    key={log.id}
                    className={`hover:bg-gray-50 dark:hover:bg-transparent text-text-muted ${log === paginatedLogs[paginatedLogs.length - 1] ? '' : 'border-b border-border-muted'}`}
                  >
                    <TableCell className="text-center font-medium">
                      {getUserName(log.created_by)}
                    </TableCell>
                    <TableCell className="text-center">{log.engagement}</TableCell>
                    <TableCell className="text-center">{formatDate(log.date)}</TableCell>
                    <TableCell className="text-center">{getWeekEnding(log.date)}</TableCell>
                    <TableCell className="text-center">{formatHours(log.hours_worked)}</TableCell>
                    <TableCell className="text-center">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(log.status)}`}
                      >
                        {log.status}
                      </span>
                    </TableCell>
                    <TableCell className="text-center">
                      <div className="flex gap-2 justify-center">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleReview(log)}
                          className="flex items-center gap-1 border-primary text-primary bg-transparent hover:text-primary hover:bg-transparent duration-300 transition-all hover:translate-y-0.5"
                        >
                          <Eye className="w-4 h-4" />
                          Review
                        </Button>
                        {log.status === 'PENDING' && (
                          <Button
                            variant="default"
                            size="sm"
                            onClick={() => handleApprove(log.id)}
                            className="flex items-center gap-1 bg-primary hover:bg-primary-hover duration-300 transition-all hover:translate-y-0.5"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                            Approve
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
        <div className="flex justify-between items-center mt-4">
          <Button
            variant="outline"
            onClick={handleExport}
            disabled={isExporting}
            className="flex items-center gap-2 border-primary text-primary bg-transparent hover:text-primary hover:bg-transparent duration-300 transition-all hover:translate-y-0.5"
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
                      className="cursor-pointer"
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

      <TimesheetReviewDialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        log={selectedLog}
        logs={logs}
        getUserName={getUserName}
        getWeekEnding={getWeekEnding}
        onLogUpdate={handleLogUpdate}
      />
    </>
  );
}

export default TimesheetTable;
