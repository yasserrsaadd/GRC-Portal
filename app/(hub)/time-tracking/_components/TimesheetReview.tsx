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
import { useAlert } from '@/context/alert-context';
import Requests from '@/lib/api';
import type { Log } from '@/lib/types/timetracking.types';
import { useState } from 'react';
import { SELECT_CONTENT_CLASS, SELECT_ITEM_CLASS } from './timeTrackingStyles';

interface TimesheetReviewProps {
  isOpen: boolean;
  onClose: () => void;
  log: Log | null;
  getUserName: (userId: number) => string;
  getWeekEnding: (dateString: string) => string;
  onLogUpdate: (updatedLog: Log) => void;
}

function TimesheetReview({
  isOpen,
  onClose,
  log,
  getUserName,
  getWeekEnding,
  onLogUpdate,
}: TimesheetReviewProps) {
  const { addAlert } = useAlert();
  const [decision, setDecision] = useState<string>('');
  const [managerComment, setManagerComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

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
      <DialogContent className="lg:max-w-3xl max-h-[90vh] overflow-y-auto bg-bg-light border-border">
        <DialogHeader className="border-b-2 border-border-muted gap-0 pb-2">
          <DialogTitle className="text-xl">Review Timesheet</DialogTitle>
          <DialogDescription className="text-text-muted">
            Validate, comment, and set a decision for this timesheet entry.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 text-center">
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
              <p className="text-xs font-semibold uppercase mb-1">Activity Type</p>
              <p className="text-base font-medium text-primary capitalize">
                {log.activity_type || 'N/A'}
              </p>
            </div>
            <div className="border border-border-muted rounded-md p-4">
              <p className="text-xs font-semibold uppercase mb-1">Week Ending</p>
              <p className="text-base font-medium text-primary">{getWeekEnding(log.date)}</p>
            </div>
            <div className="border border-border-muted rounded-md p-4">
              <p className="text-xs font-semibold uppercase mb-1">Hours Worked</p>
              <p className="text-base font-medium text-primary">
                {parseFloat(log.hours_worked || '0').toFixed(1)}
              </p>
            </div>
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
              className="bg-primary hover:bg-primary/90 dark:text-white"
            >
              {isSubmitting ? 'Processing...' : 'Apply Decision'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default TimesheetReview;
