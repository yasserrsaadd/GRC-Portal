import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import Requests from '@/lib/api';
import { CheckCircle2, Eye } from 'lucide-react';
import { useEffect, useState } from 'react';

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

function ManagerView() {
  const [logs, setLogs] = useState<Log[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedLog, setSelectedLog] = useState<Log | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);

        // Fget the user
        // const userRes = await Requests.Auth.getUser();
        // const user = userRes.data.user;
        // const orgId = `${user.organization_id}`;

        // fetch company users
        const companyUsersRes = await Requests.Auth.getCurrentOrginationUsers(
          1,
          Number.MAX_SAFE_INTEGER,
        );

        // Ensure users is an array
        const usersData = Array.isArray(companyUsersRes.data)
          ? companyUsersRes.data
          : companyUsersRes.data?.users || [];
        setUsers(usersData);

        // Fetch logs
        const logsRes = await Requests.TimeTracking.getAllLogs();

        // Ensure logs is an array
        const logsData = Array.isArray(logsRes.data)
          ? logsRes.data
          : Array.isArray(logsRes)
            ? logsRes
            : [];
        setLogs(logsData);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const getUserName = (userId: number) => {
    if (!Array.isArray(users) || users.length === 0) {
      return 'Unknown User';
    }
    const user = users.find((u) => u.id === userId);
    return user ? user.name : 'Unknown User';
  };

  const getWeekEnding = (dateString: string) => {
    const date = new Date(dateString);
    const dayOfWeek = date.getDay();
    const daysToSaturday = 6 - dayOfWeek;
    const saturday = new Date(date);
    saturday.setDate(date.getDate() + daysToSaturday);

    const day = saturday.getDate().toString().padStart(2, '0');
    const month = saturday.toLocaleString('en-US', { month: 'short' });
    const year = saturday.getFullYear();

    return `${day} ${month} ${year}`;
  };

  const handleReview = (log: Log) => {
    setSelectedLog(log);
    setIsDialogOpen(true);
  };

  const handleApprove = async (id: number) => {
    try {
      await Requests.TimeTracking.approveLog(id);
      console.log('Log approved:', id);

      // Update local state to reflect the approval
      setLogs(logs.map((log) => (log.id === id ? { ...log, status: 'APPROVED' } : log)));
    } catch (error) {
      console.error('Error approving log:', error);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'APPROVED':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'PENDING':
        return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'REJECTED':
        return 'text-red-600 bg-red-50 border-red-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  if (isLoading) {
    return (
      <div className="mt-8 bg-bg-light p-5 rounded-md">
        <h3 className="text-primary font-bold text-xl">Team Time Overview</h3>
        <div className=" p-4 mt-5 rounded-md flex items-center justify-center">
          <LoadingSpinner />
        </div>
      </div>
    );
  }

  return (
    <div className="mt-8 bg-bg-light p-5 rounded-md">
      <h3 className="text-primary font-bold text-xl mb-5">Team Time Overview</h3>

      <div className="border rounded-md overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-50 dark:bg-transparent">
              <TableHead className="font-semibold py-4 text-center">Team Member</TableHead>
              <TableHead className="font-semibold py-4 text-center">Engagement</TableHead>
              <TableHead className="font-semibold py-4 text-center">Week Ending</TableHead>
              <TableHead className="font-semibold py-4 text-center">Total Hours</TableHead>
              <TableHead className="font-semibold py-4 text-center">Status</TableHead>
              <TableHead className="font-semibold py-4 text-center">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {logs.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center text-gray-500 py-8">
                  No timesheet entries found
                </TableCell>
              </TableRow>
            ) : (
              logs.map((log) => (
                <TableRow key={log.id} className="hover:bg-gray-50">
                  <TableCell className="font-medium">{getUserName(log.created_by)}</TableCell>
                  <TableCell>{log.engagement}</TableCell>
                  <TableCell>{getWeekEnding(log.date)}</TableCell>
                  <TableCell>{log.hours_worked}h</TableCell>
                  <TableCell>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(log.status)}`}
                    >
                      {log.status}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex gap-2 justify-end">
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
    </div>
  );
}

export default ManagerView;
