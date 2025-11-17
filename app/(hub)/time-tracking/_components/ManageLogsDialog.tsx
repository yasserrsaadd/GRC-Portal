'use client';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { useAlert } from '@/context/alert-context';
import Requests from '@/lib/api';
import { EntryData } from '@/lib/types/timetracking.types';
import { AlertCircle, Calendar, Loader2, Pencil, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';

interface LogEntry {
  id: number;
  date: string;
  hours: number;
  engagement: string;
}

interface ManageLogsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  weekDates: string[];
  timesheetData: Array<{
    engagement: string;
    log_ids: number[];
  }>;
  onRefresh: () => void;
}

export default function ManageLogsDialog({
  open,
  onOpenChange,
  weekDates,
  timesheetData,
  onRefresh,
}: ManageLogsDialogProps) {
  const { addAlert } = useAlert();

  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<number | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [editMode, setEditMode] = useState<number | null>(null);
  const [editEngagement, setEditEngagement] = useState<string>('');
  const [confirmDelete, setConfirmDelete] = useState<number | null>(null);

  useEffect(() => {
    if (!open) {
      setLogs([]);
      return;
    }

    const fetchLogs = async () => {
      setLoading(true);
      try {
        const data = await Requests.TimeTracking.getCurrentUserLogs();

        if (!Array.isArray(data)) {
          setLogs([]);
          return;
        }

        const timesheetLogIds = new Set<number>();
        timesheetData.forEach((entry) => entry.log_ids?.forEach((id) => timesheetLogIds.add(id)));

        const filteredLogs: LogEntry[] = data
          .filter(
            (log: any) =>
              log && typeof log.id === 'number' && timesheetLogIds.has(log.id) && log.date,
          )
          .map((log: any) => ({
            id: log.id,
            date: log.date,
            hours: parseFloat(log.hours_worked) || 0,
            engagement: log.engagement || 'Unknown',
          }))
          .sort((a, b) => b.date.localeCompare(a.date));

        setLogs(filteredLogs);
      } catch (error: any) {
        addAlert({
          title: 'Failed to load logs',
          type: 'error',
          duration: 3000,
        });
      } finally {
        setLoading(false);
      }
    };

    fetchLogs();
  }, [open, timesheetData, addAlert]);

  //
  const refreshLogs = async () => {
    try {
      const data = await Requests.TimeTracking.getCurrentUserLogs();
      if (!Array.isArray(data)) return;

      const timesheetLogIds = new Set<number>();
      timesheetData.forEach((entry) => entry.log_ids?.forEach((id) => timesheetLogIds.add(id)));

      const updatedLogs: LogEntry[] = data
        .filter(
          (log: any) =>
            log && typeof log.id === 'number' && timesheetLogIds.has(log.id) && log.date,
        )
        .map((log: any) => ({
          id: log.id,
          date: log.date,
          hours: parseFloat(log.hours_worked) || 0,
          engagement: log.engagement || 'Unknown',
        }))
        .sort((a, b) => b.date.localeCompare(a.date));

      setLogs(updatedLogs);
    } catch (error) {
      addAlert({ title: 'Failed to refresh logs', type: 'error', duration: 3000 });
    }
  };

  const handleUpdate = async (logId: number) => {
    const trimmed = editEngagement.trim();
    if (!trimmed) {
      addAlert({ title: 'Engagement name cannot be empty', type: 'error', duration: 3000 });
      return;
    }

    setUpdatingId(logId);
    try {
      const originalLogResponse = await Requests.TimeTracking.getCurrentUserLogs();
      const originalLog = originalLogResponse.find((log: any) => log.id === logId);

      if (!originalLog) {
        throw new Error('Log not found');
      }

      const updatedData: EntryData = {
        date: originalLog.date,
        engagement: trimmed,
        activity_type: originalLog.activity_type,
        hours_worked: parseFloat(originalLog.hours_worked),
        description: originalLog.description,
        status: originalLog.status,
      };

      // update
      await Requests.TimeTracking.updateLog(updatedData, logId);

      addAlert({ title: 'Engagement updated', type: 'success', duration: 3000 });
      setEditMode(null);
      await refreshLogs();
    } catch (error: any) {
      console.error('Update error:', error);
      addAlert({ title: 'Failed to update', type: 'error', duration: 3000 });
    } finally {
      setUpdatingId(null);
    }
  };
  const confirmAndDelete = async () => {
    if (!confirmDelete) return;

    setDeletingId(confirmDelete);
    try {
      await Requests.TimeTracking.deleteLog(confirmDelete);
      addAlert({ title: 'Log deleted', type: 'success', duration: 3000 });
      setConfirmDelete(null);
      await refreshLogs();
    } catch (error) {
      addAlert({ title: 'Failed to delete', type: 'error', duration: 3000 });
    } finally {
      setDeletingId(null);
    }
  };

  const startEdit = (log: LogEntry) => {
    setEditMode(log.id);
    setEditEngagement(log.engagement);
  };

  const handleClose = () => {
    onOpenChange(false);
    onRefresh();
  };

  return (
    <>
      {/* dialog */}
      <Dialog open={open} onOpenChange={handleClose}>
        <DialogContent className="max-w-[90%] sm:max-w-2xl md:max-w-3xl lg:max-w-4xl max-h-[80vh] overflow-y-auto border-border">
          <DialogHeader className="border-b pb-4 border-border">
            <DialogTitle className="flex items-center gap-2 text-text-muted">
              <Calendar className="h-5 w-5 text-primary" />
              Manage Timesheet Logs
            </DialogTitle>
            <DialogDescription className='text-text-muted'>
              Manage Timesheet Logs for the current week (<strong>{weekDates[0]}</strong> –{' '}
              <strong>{weekDates[6]}</strong>).
            </DialogDescription>
          </DialogHeader>

          <div className="mt-4">
            {loading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="h-6 w-6 animate-spin" />
              </div>
            ) : logs.length === 0 ? (
              <p className="text-center text-text-muted py-8">
                No logs found in the current timesheet.
              </p>
            ) : (
              <div className="space-y-2">
                {logs.map((log) => (
                  <div
                    key={log.id}
                    className="flex items-center justify-between p-3 rounded-md border bg-primary/5 border-primary/30 hover:shadow-sm"
                  >
                    <div className="flex-1 grid grid-cols-3 gap-3 text-sm items-center">
                      {/* name */}
                      <div>
                        {editMode === log.id ? (
                          <Input
                            value={editEngagement}
                            onChange={(e) => setEditEngagement(e.target.value)}
                            className="w-full"
                            autoFocus
                            onKeyDown={(e) => e.key === 'Enter' && handleUpdate(log.id)}
                          />
                        ) : (
                          <span className="font-medium text-text-muted">{log.engagement}</span>
                        )}
                      </div>

                      {/* date */}
                      <div className="text-text-muted">
                        {new Date(log.date).toLocaleDateString('en-US', {
                          weekday: 'short',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </div>

                      {/* hours */}
                      <div>
                        <span className="font-medium text-text-muted">
                          {log.hours.toFixed(1)} hrs
                        </span>
                      </div>
                    </div>

                    {/* buttons */}
                    <div className="flex items-center gap-1">
                      {editMode === log.id ? (
                        <>
                          <Button
                            className="dark:text-white"
                            size="sm"
                            onClick={() => handleUpdate(log.id)}
                            disabled={updatingId === log.id}
                          >
                            {updatingId === log.id ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              'Save'
                            )}
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => setEditMode(null)}>
                            Cancel
                          </Button>
                        </>
                      ) : (
                        <>
                          <Button
                            size="icon"
                            variant="ghost"
                            onClick={() => startEdit(log)}
                            className="h-8 w-8"
                            title="Edit engagement"
                          >
                            <Pencil className="h-4 w-4 text-primary" />
                          </Button>
                          <Button
                            size="icon"
                            variant="ghost"
                            onClick={() => setConfirmDelete(log.id)}
                            disabled={deletingId === log.id}
                            className="h-8 w-8 text-destructive hover:text-destructive"
                            title="Delete log"
                          >
                            {deletingId === log.id ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              <Trash2 className="h-4 w-4" />
                            )}
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <DialogFooter className="mt-6 pt-4 border-t border-border">
            <Button variant="outline" onClick={handleClose}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* confirm */}
      <Dialog open={!!confirmDelete} onOpenChange={() => setConfirmDelete(null)}>
        <DialogContent className="max-w-md border-border">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-destructive">
              <AlertCircle className="h-5 w-5" />
              Confirm Deletion
            </DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this time log? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>

          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => setConfirmDelete(null)}
              disabled={deletingId !== null}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={confirmAndDelete}
              disabled={deletingId !== null}
              className="dark:text-white"
            >
              {deletingId === confirmDelete ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : null}
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
