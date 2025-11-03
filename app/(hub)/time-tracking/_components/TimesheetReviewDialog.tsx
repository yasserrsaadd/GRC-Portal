import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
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
import type { DailyHoursRow, Log } from '@/lib/types/timetracking.types';
import { SELECT_CONTENT_CLASS, SELECT_ITEM_CLASS } from './timeTrackingStyles';

interface TimesheetReviewDialogProps {
  isOpen: boolean;
  onClose: () => void;
  log: Log | null;
  logs: Log[];
  getUserName: (userId: number) => string;
  getWeekEnding: (dateString: string) => string;
  onLogUpdate: (updatedLog: Log) => void;
}

function TimesheetReviewDialog({
  isOpen,
  onClose,
  log,
  logs,
  getUserName,
  getWeekEnding,
  onLogUpdate,
}: TimesheetReviewDialogProps) {
  const { addAlert } = useAlert();
  const [decision, setDecision] = useState<string>('');
  const [managerComment, setManagerComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoadingTimesheet, setIsLoadingTimesheet] = useState(false);
  const [timesheetData, setTimesheetData] = useState<DailyHoursRow[]>([]);
  const [weekDates, setWeekDates] = useState<string[]>([]);

  useEffect(() => {
    if (isOpen && log) {
      fetchTimesheetData();
    }
  }, [isOpen, log, logs]);

  const fetchTimesheetData = () => {
    if (!log) return;

    setIsLoadingTimesheet(true);
    try {
      // calc week
      const date = new Date(log.date);
      const dayOfWeek = date.getDay();
      const daysToSunday = dayOfWeek === 0 ? 0 : 7 - dayOfWeek;
      const sunday = new Date(date);
      sunday.setDate(date.getDate() + daysToSunday);
      const weekStart = new Date(sunday);
      weekStart.setDate(sunday.getDate() - 6); // Mon = Sun -6

      const dates: string[] = [];
      const current = new Date(weekStart);
      while (current <= sunday) {
        dates.push(current.toISOString().split('T')[0]);
        current.setDate(current.getDate() + 1);
      }
      setWeekDates(dates);

      // filter logs per user
      const weekEnding = getWeekEnding(log.date);
      const filteredLogs = logs.filter(
        (l) =>
          l.created_by === log.created_by &&
          l.engagement === log.engagement &&
          getWeekEnding(l.date) === weekEnding,
      );

      if (filteredLogs.length === 0) {
        setTimesheetData([]);
        setIsLoadingTimesheet(false);
        return;
      }

      const activitiesMap = new Map<string, { days: Record<string, number>; total: number }>();
      filteredLogs.forEach((l) => {
        const act = l.activity_type || 'Unknown';
        if (!activitiesMap.has(act)) {
          activitiesMap.set(act, { days: {}, total: 0 });
        }
        const activityData = activitiesMap.get(act)!;
        const dateStr = l.date;
        const hours = parseFloat(l.hours_worked || '0');
        activityData.days[dateStr] = (activityData.days[dateStr] || 0) + hours;
        activityData.total += hours;
      });

      const rows: DailyHoursRow[] = Array.from(activitiesMap.entries()).map(([activity, data]) => ({
        activity,
        mon: data.days[dates[0]] || 0,
        tue: data.days[dates[1]] || 0,
        wed: data.days[dates[2]] || 0,
        thu: data.days[dates[3]] || 0,
        fri: data.days[dates[4]] || 0,
        sat: data.days[dates[5]] || 0,
        sun: data.days[dates[6]] || 0,
        total: data.total,
      }));

      setTimesheetData(rows);
    } catch (error) {
      console.error('Error processing timesheet data:', error);
      addAlert({
        title: 'Error loading timesheet data',
        type: 'error',
        duration: 5000,
      });
      setTimesheetData([]);
    } finally {
      setIsLoadingTimesheet(false);
    }
  };

  const calculateColumnTotals = () => {
    if (timesheetData.length === 0) {
      return { mon: 0, tue: 0, wed: 0, thu: 0, fri: 0, sat: 0, sun: 0, total: 0 };
    }

    return timesheetData.reduce(
      (acc, row) => ({
        mon: acc.mon + row.mon,
        tue: acc.tue + row.tue,
        wed: acc.wed + row.wed,
        thu: acc.thu + row.thu,
        fri: acc.fri + row.fri,
        sat: acc.sat + row.sat,
        sun: acc.sun + row.sun,
        total: acc.total + row.total,
      }),
      { mon: 0, tue: 0, wed: 0, thu: 0, fri: 0, sat: 0, sun: 0, total: 0 },
    );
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
    setTimesheetData([]);
    onClose();
  };

  if (!log) return null;

  const columnTotals = calculateColumnTotals();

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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-center">
            <div className="border border-border-muted rounded-md p-4">
              <p className="text-xs font-semibold uppercase mb-1">Member</p>
              <p className="text-base font-medium text-primary capitalize">
                {getUserName(log.created_by)}
              </p>
            </div>
            <div className="border border-border-muted rounded-md p-4">
              <p className="text-xs font-semibold uppercase mb-1">Engagement</p>
              <p className="text-base font-medium text-primary capitalize">{log.engagement}</p>
            </div>
            <div className="border border-border-muted rounded-md p-4">
              <p className="text-xs font-semibold uppercase mb-1">Week Ending</p>
              <p className="text-base font-medium text-primary">{getWeekEnding(log.date)}</p>
            </div>
            <div className="border border-border-muted rounded-md p-4">
              <p className="text-xs font-semibold uppercase mb-1">Total Hours</p>

              <p className="text-base font-medium text-primary">{columnTotals.total.toFixed(1)}</p>
            </div>
          </div>

          <div className="w-full">
            {isLoadingTimesheet ? (
              <div className="flex items-center justify-center py-10">
                <LoadingSpinner />
              </div>
            ) : (
              <div className="border border-border-muted rounded-lg overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="border-border-muted">
                      <TableHead className="font-semibold text-xs text-center">
                        Activity Type
                      </TableHead>
                      <TableHead className="font-semibold text-xs text-center">Mon</TableHead>
                      <TableHead className="font-semibold text-xs text-center">Tue</TableHead>
                      <TableHead className="font-semibold text-xs text-center">Wed</TableHead>
                      <TableHead className="font-semibold text-xs text-center">Thu</TableHead>
                      <TableHead className="font-semibold text-xs text-center">Fri</TableHead>
                      <TableHead className="font-semibold text-xs text-center">Sat</TableHead>
                      <TableHead className="font-semibold text-xs text-center">Sun</TableHead>
                      <TableHead className="font-semibold text-xs text-center">Total</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {timesheetData.length > 0 ? (
                      <>
                        {timesheetData.map((row, idx) => (
                          <TableRow key={idx}>
                            <TableCell className="font-medium text-sm text-center">
                              {row.activity}
                            </TableCell>
                            <TableCell className="text-center text-sm">
                              {row.mon.toFixed(1)}
                            </TableCell>
                            <TableCell className="text-center text-sm">
                              {row.tue.toFixed(1)}
                            </TableCell>
                            <TableCell className="text-center text-sm">
                              {row.wed.toFixed(1)}
                            </TableCell>
                            <TableCell className="text-center text-sm">
                              {row.thu.toFixed(1)}
                            </TableCell>
                            <TableCell className="text-center text-sm">
                              {row.fri.toFixed(1)}
                            </TableCell>
                            <TableCell className="text-center text-sm">
                              {row.sat.toFixed(1)}
                            </TableCell>
                            <TableCell className="text-center text-sm">
                              {row.sun.toFixed(1)}
                            </TableCell>
                            <TableCell className="text-center text-sm font-semibold">
                              {row.total.toFixed(1)}
                            </TableCell>
                          </TableRow>
                        ))}
                      </>
                    ) : (
                      <TableRow>
                        <TableCell colSpan={9} className="text-center py-8">
                          No activity data available for this engagement
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            )}
          </div>

          {/* Decision Select */}
          <div className="w-full">
            <label className="text-sm font-semibold mb-2 block">Decision</label>
            <Select value={decision} onValueChange={setDecision}>
              <SelectTrigger className="w-full border-border-muted text-text-subtle">
                <SelectValue placeholder="Select decision..." />
              </SelectTrigger>
              <SelectContent className={SELECT_CONTENT_CLASS}>
                <SelectItem value="APPROVED" className={SELECT_ITEM_CLASS}>
                  Approve
                </SelectItem>
                <SelectItem value="DECLINED" className={SELECT_ITEM_CLASS}>
                  Decline
                </SelectItem>
                <SelectItem value="CHANGES_REQUESTED" className={SELECT_ITEM_CLASS}>
                  Request Changes
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Manager Comment */}
          <div className="w-full">
            <label className="text-sm font-semibold mb-2 block">
              Manager Comment <span className="text-gray-400 font-normal">(optional)</span>
            </label>
            <Input
              value={managerComment}
              onChange={(e) => setManagerComment(e.target.value)}
              placeholder="Notes to the submitter or audit trail..."
              className="w-full border-border-muted"
            />
          </div>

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
