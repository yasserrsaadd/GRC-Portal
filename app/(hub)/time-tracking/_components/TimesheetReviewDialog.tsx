import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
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
import { Log } from '@/lib/types/timetracking.types';
import { useState } from 'react';

interface TimesheetReviewDialogProps {
  isOpen: boolean;
  onClose: () => void;
  log: Log | null;
  getUserName: (userId: number) => string;
  getWeekEnding: (dateString: string) => string;
  onLogUpdate: (updatedLog: Log) => void;
}

// Mock data
const mockDailyHours = [
  {
    activity: 'Development',
    mon: '8',
    tue: '7.5',
    wed: '8',
    thu: '6',
    fri: '8',
    sat: '0',
    sun: '0',
    total: '37.5',
  },
  {
    activity: 'Meetings',
    mon: '1',
    tue: '1.5',
    wed: '1',
    thu: '2',
    fri: '1',
    sat: '0',
    sun: '0',
    total: '6.5',
  },
  {
    activity: 'Code Review',
    mon: '0.5',
    tue: '1',
    wed: '0.5',
    thu: '1',
    fri: '0.5',
    sat: '0',
    sun: '0',
    total: '3.5',
  },
];

function TimesheetReviewDialog({
  isOpen,
  onClose,
  log,
  getUserName,
  getWeekEnding,
  onLogUpdate,
}: TimesheetReviewDialogProps) {
  const { addAlert } = useAlert();
  const [decision, setDecision] = useState<string>('');
  const [managerComment, setManagerComment] = useState('');
  const [showChangeLog, setShowChangeLog] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const day = date.getDate().toString().padStart(2, '0');
    const month = date.toLocaleString('en-US', { month: 'short' });
    const year = date.getFullYear();
    return `${day} ${month} ${year}`;
  };

  const handleApplyDecision = async () => {
    if (!log || !decision) {
      addAlert({
        title: 'Please select a decision',
        type: 'error',
        duration: 5000,
      });
      return;
    }

    setIsSubmitting(true);
    try {
      if (decision === 'APPROVED') {
        await Requests.TimeTracking.approveLog(log.id);
        addAlert({
          title: 'Timesheet approved successfully',
          type: 'success',
          duration: 5000,
        });
        onLogUpdate({ ...log, status: 'APPROVED' });
      } else if (decision === 'DECLINED') {
        await Requests.TimeTracking.declineLog(log.id);
        addAlert({
          title: 'Timesheet declined',
          type: 'success',
          duration: 5000,
        });
        onLogUpdate({ ...log, status: 'DECLINED' });
      } else if (decision === 'CHANGES_REQUESTED') {
        // Backend endpoint not yet available
        addAlert({
          title: 'Changes requested (pending backend implementation)',
          type: 'success',
          duration: 5000,
        });
        // onLogUpdate({ ...log, status: 'CHANGES_REQUESTED' });
      }

      // Reset form
      setDecision('');
      setManagerComment('');
      onClose();
    } catch (error) {
      addAlert({
        title: 'Error processing decision',
        type: 'error',
        duration: 5000,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setDecision('');
    setManagerComment('');
    onClose();
  };

  if (!log) return null;

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="lg:max-w-3xl max-h-[90vh] overflow-y-auto bg-bg-light">
        <DialogHeader className="border-b-2 border-border-muted gap-0 pb-2">
          <DialogTitle className="text-xl">Review Timesheet</DialogTitle>
          <DialogDescription className="text-text-muted">
            Validate, comment, and set a decision. A summary of entries is shown below for
            transparency.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          {/* Info Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Member</p>
              <p className="text-base font-medium">{getUserName(log.created_by)}</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Engagement</p>
              <p className="text-base font-medium">{log.engagement}</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Week Ending</p>
              <p className="text-base font-medium">{getWeekEnding(log.date)}</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Total Hours</p>
              <p className="text-base font-medium">{log.hours_worked}h</p>
            </div>
          </div>

          {/* Daily Hours Table */}
          <div className="w-full">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Daily Hours Breakdown</h3>
            <div className="border rounded-lg overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-50">
                    <TableHead className="font-semibold text-xs">Activity</TableHead>
                    <TableHead className="font-semibold text-xs text-center">Mon</TableHead>
                    <TableHead className="font-semibold text-xs text-center">Tue</TableHead>
                    <TableHead className="font-semibold text-xs text-center">Wed</TableHead>
                    <TableHead className="font-semibold text-xs text-center">Thu</TableHead>
                    <TableHead className="font-semibold text-xs text-center">Fri</TableHead>
                    <TableHead className="font-semibold text-xs text-center">Sat</TableHead>
                    <TableHead className="font-semibold text-xs text-center">Sun</TableHead>
                    <TableHead className="font-semibold text-xs text-center bg-blue-50">
                      Total
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockDailyHours.map((row, idx) => (
                    <TableRow key={idx}>
                      <TableCell className="font-medium text-sm">{row.activity}</TableCell>
                      <TableCell className="text-center text-sm">{row.mon}</TableCell>
                      <TableCell className="text-center text-sm">{row.tue}</TableCell>
                      <TableCell className="text-center text-sm">{row.wed}</TableCell>
                      <TableCell className="text-center text-sm">{row.thu}</TableCell>
                      <TableCell className="text-center text-sm">{row.fri}</TableCell>
                      <TableCell className="text-center text-sm">{row.sat}</TableCell>
                      <TableCell className="text-center text-sm">{row.sun}</TableCell>
                      <TableCell className="text-center text-sm font-semibold bg-blue-50">
                        {row.total}
                      </TableCell>
                    </TableRow>
                  ))}
                  <TableRow className="bg-gray-50">
                    <TableCell className="font-semibold text-sm">Total</TableCell>
                    <TableCell className="text-center font-semibold text-sm">9.5</TableCell>
                    <TableCell className="text-center font-semibold text-sm">10</TableCell>
                    <TableCell className="text-center font-semibold text-sm">9.5</TableCell>
                    <TableCell className="text-center font-semibold text-sm">9</TableCell>
                    <TableCell className="text-center font-semibold text-sm">9.5</TableCell>
                    <TableCell className="text-center font-semibold text-sm">0</TableCell>
                    <TableCell className="text-center font-semibold text-sm">0</TableCell>
                    <TableCell className="text-center font-semibold text-sm bg-blue-100">
                      47.5
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </div>

          {/* Decision Select */}
          <div className="w-full">
            <label className="text-sm font-semibold text-gray-700 mb-2 block">Decision</label>
            <Select value={decision} onValueChange={setDecision}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select decision..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="APPROVED">Approve</SelectItem>
                <SelectItem value="DECLINED">Decline</SelectItem>
                <SelectItem value="CHANGES_REQUESTED">Request Changes</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Manager Comment */}
          <div className="w-full">
            <label className="text-sm font-semibold text-gray-700 mb-2 block">
              Manager Comment <span className="text-gray-400 font-normal">(optional)</span>
            </label>
            <Input
              value={managerComment}
              onChange={(e) => setManagerComment(e.target.value)}
              placeholder="Notes to the submitter or audit trail..."
              className="w-full"
            />
          </div>

          {/* Change Log Section */}
          {/* <div className="w-full">
            <button
              onClick={() => setShowChangeLog(!showChangeLog)}
              className="flex items-center gap-2 text-sm font-semibold text-gray-700 hover:text-gray-900 transition-colors"
            >
              {showChangeLog ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              Change Log
            </button>
            
            {showChangeLog && (
              <div className="mt-3 space-y-2">
                <div className="border-l-4 border-red-500 bg-red-50 p-3 rounded-r">
                  <p className="text-sm text-gray-800">
                    <span className="font-semibold">Rejected</span> - 16/10/2025, 12:30:06 PM. Manager
                  </p>
                </div>
                <div className="border-l-4 border-yellow-500 bg-yellow-50 p-3 rounded-r">
                  <p className="text-sm text-gray-800">
                    <span className="font-semibold">Changes Requested</span> - 15/10/2025, 09:15:22 AM. Manager
                  </p>
                </div>
                <div className="border-l-4 border-blue-500 bg-blue-50 p-3 rounded-r">
                  <p className="text-sm text-gray-800">
                    <span className="font-semibold">Submitted</span> - 14/10/2025, 04:45:18 PM. {getUserName(log.created_by)}
                  </p>
                </div>
              </div>
            )}
          </div> */}

          {/* Action Buttons */}
          <div className="flex justify-between items-center pt-4">
            <Button variant="outline" onClick={handleClose} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button
              onClick={handleApplyDecision}
              disabled={isSubmitting || !decision}
              className="bg-primary hover:bg-primary/90"
            >
              {isSubmitting ? 'Processing...' : 'Apply Decision'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default TimesheetReviewDialog;
