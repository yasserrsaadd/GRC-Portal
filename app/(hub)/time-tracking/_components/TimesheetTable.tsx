import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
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
import Requests from '@/lib/api';
import { CheckCircle2, Download, Eye } from 'lucide-react';
import { useState } from 'react';

interface Log {
  activity_type: string;
  company_id: number;
  created_at: string;
  created_by: number;
  date: string;
  description: string;
  engagement: string;
  hours_worked: string;
  id: number;
  status: string;
  updated_at: string;
}

interface User {
  id: number;
  name: string;
  email: string;
  position?: string;
  about?: string;
}

interface TimesheetTableProps {
  logs: Log[];
  setLogs: React.Dispatch<React.SetStateAction<Log[]>>;
  users: User[];
  getUserName: (userId: number) => string;
  getWeekEnding: (dateString: string) => string;
}

function TimesheetTable({ logs, setLogs, users, getUserName, getWeekEnding }: TimesheetTableProps) {
  const [selectedLog, setSelectedLog] = useState<Log | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [nameFilter, setNameFilter] = useState('');
  const [engagementFilter, setEngagementFilter] = useState('');
  const [dateFilter, setDateFilter] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>('');
  const [sortOption, setSortOption] = useState<string>('');
  const [currentPage, setCurrentPage] = useState(1);
  const logsPerPage = 10;

  const handleReview = (log: Log) => {
    setSelectedLog(log);
    setIsDialogOpen(true);
  };

  const handleApprove = async (id: number) => {
    try {
      await Requests.TimeTracking.approveLog(id);
      console.log('Log approved:', id);
      setLogs(logs.map((log) => (log.id === id ? { ...log, status: 'APPROVED' } : log)));
    } catch (error) {
      console.error('Error approving log:', error);
    }
  };

  const handleExport = () => {
    // export functionality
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

  // Pagination logic
  const totalPages = Math.ceil(sortedLogs.length / logsPerPage);
  const startIndex = (currentPage - 1) * logsPerPage;
  const paginatedLogs = sortedLogs.slice(startIndex, startIndex + logsPerPage);

  // Generate page numbers (current page ± 1, capped by totalPages)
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
      <div className="p-5 bg-bg-light rounded-md">
        <h3 className="text-primary font-bold text-xl mb-5">Team Time Overview</h3>
        <div className="mb-4 grid grid-cols-1 md:grid-cols-5 gap-4">
          <Input
            placeholder="Filter by team member"
            value={nameFilter}
            onChange={(e) => setNameFilter(e.target.value)}
            className="w-full"
          />
          <Input
            placeholder="Filter by engagement"
            value={engagementFilter}
            onChange={(e) => setEngagementFilter(e.target.value)}
            className="w-full"
          />
          <input
            type="date"
            value={dateFilter || ''}
            onChange={(e) => setDateFilter(e.target.value || null)}
            className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Filter by date"
          />
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All</SelectItem>
              <SelectItem value="APPROVED">Approved</SelectItem>
              <SelectItem value="PENDING">Pending</SelectItem>
              <SelectItem value="DECLINED">Declined</SelectItem>
            </SelectContent>
          </Select>
          <Select value={sortOption} onValueChange={setSortOption}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Sort by hours" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Recent">Recent</SelectItem>
              <SelectItem value="High to Low">High to Low</SelectItem>
              <SelectItem value="Low to High">Low to High</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="border rounded-md overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50 dark:bg-transparent">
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
                    className={`hover:bg-gray-50 ${log === paginatedLogs[paginatedLogs.length - 1] ? '' : 'border-b'}`}
                  >
                    <TableCell className="text-center">{getUserName(log.created_by)}</TableCell>
                    <TableCell className="text-center">{log.engagement}</TableCell>
                    <TableCell className="text-center">{formatDate(log.date)}</TableCell>
                    <TableCell className="text-center">{getWeekEnding(log.date)}</TableCell>
                    <TableCell className="text-center">{log.hours_worked}h</TableCell>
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
                          className="flex items-center gap-1"
                        >
                          <Eye className="w-4 h-4" />
                          Review
                        </Button>
                        {log.status === 'PENDING' && (
                          <Button
                            variant="default"
                            size="sm"
                            onClick={() => handleApprove(log.id)}
                            className="flex items-center gap-1 bg-green-600 hover:bg-green-700"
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
          <Button variant="outline" onClick={handleExport} className="flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export
          </Button>
          <div className="ml-auto">
            <Pagination>
              <PaginationContent>
                <PaginationItem>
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
                    >
                      {page}
                    </PaginationLink>
                  </PaginationItem>
                ))}
                <PaginationItem>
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

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl bg-bg-light">
          <DialogHeader>
            <DialogTitle>Review Timesheet</DialogTitle>
          </DialogHeader>

          {selectedLog && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-semibold text-gray-600">Team Member</p>
                  <p className="text-base">{getUserName(selectedLog.created_by)}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-600">Engagement</p>
                  <p className="text-base">{selectedLog.engagement}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-600">Date</p>
                  <p className="text-base">{formatDate(selectedLog.date)}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-600">Week Ending</p>
                  <p className="text-base">{getWeekEnding(selectedLog.date)}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-600">Total Hours</p>
                  <p className="text-base">{selectedLog.hours_worked}h</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-600">Activity Type</p>
                  <p className="text-base">{selectedLog.activity_type}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-600">Status</p>
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(selectedLog.status)}`}
                  >
                    {selectedLog.status}
                  </span>
                </div>
              </div>

              <div>
                <p className="text-sm font-semibold text-gray-600 mb-2">Description</p>
                <p className="text-base bg-gray-50 p-3 rounded-md">{selectedLog.description}</p>
              </div>

              <div className="flex gap-2 justify-end pt-4">
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Close
                </Button>
                {selectedLog.status === 'PENDING' && (
                  <Button
                    onClick={() => {
                      handleApprove(selectedLog.id);
                      setIsDialogOpen(false);
                    }}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    Approve
                  </Button>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

export default TimesheetTable;
