import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Spinner } from '@/components/ui/spinner';
import { useAlert } from '@/context/alert-context';
import { useTimeTracking } from '@/context/TimeTrackingContext';
import Requests from '@/lib/api';
import type { TimesheetEntry, TimesheetResponse } from '@/lib/types/timetracking.types';
import { Settings } from 'lucide-react';
import { useEffect, useState } from 'react';
import ManageLogsDialog from './ManageLogsDialog';

function MyTimesheet() {
  const { addAlert } = useAlert();
  const { refreshTrigger, triggerRefresh } = useTimeTracking();
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [timesheetData, setTimesheetData] = useState<TimesheetEntry[]>([]);
  const [currentWeek, setCurrentWeek] = useState('');
  const [weekDates, setWeekDates] = useState<string[]>([]);
  const [isManageLogsOpen, setIsManageLogsOpen] = useState(false);

  useEffect(() => {
    fetchTimesheetData();
  }, [refreshTrigger]);

  const fetchTimesheetData = async () => {
    setIsLoading(true);
    try {
      const res: TimesheetResponse = await Requests.TimeTracking.getUserTimesheet();

      // Get the dates from week_start to week_end
      const dates = generateWeekDates(res.week_start, res.week_end);
      setWeekDates(dates);

      // Format the week string
      const weekString = formatWeekString(res.week_start, res.week_end);
      setCurrentWeek(weekString);

      // Map API data to table structure
      const mappedData: TimesheetEntry[] = res.engagements.map((eng) => {
        const entry: TimesheetEntry = {
          engagement: eng.engagement,
          log_ids: eng.log_ids,
          monday: eng.days[dates[0]] || 0,
          tuesday: eng.days[dates[1]] || 0,
          wednesday: eng.days[dates[2]] || 0,
          thursday: eng.days[dates[3]] || 0,
          friday: eng.days[dates[4]] || 0,
          saturday: eng.days[dates[5]] || 0,
          sunday: eng.days[dates[6]] || 0,
          total: eng.total_hours || 0,
        };
        return entry;
      });

      setTimesheetData(mappedData);
    } catch (error) {
      addAlert({
        title: 'Error fetching timesheet data',
        type: 'error',
        duration: 5000,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const generateWeekDates = (startDate: string, endDate: string): string[] => {
    const dates: string[] = [];
    const start = new Date(startDate);
    const end = new Date(endDate);

    const current = new Date(start);
    while (current <= end) {
      dates.push(current.toISOString().split('T')[0]);
      current.setDate(current.getDate() + 1);
    }

    return dates;
  };

  const formatWeekString = (startDate: string, endDate: string): string => {
    const start = new Date(startDate);
    const end = new Date(endDate);

    const formatDate = (date: Date) => {
      const day = date.getDate().toString().padStart(2, '0');
      const month = date.toLocaleString('en-US', { month: 'short' });
      const year = date.getFullYear();
      return { day, month, year };
    };

    const startFormatted = formatDate(start);
    const endFormatted = formatDate(end);

    return `${startFormatted.day} ${startFormatted.month} – ${endFormatted.day} ${endFormatted.month} ${endFormatted.year}`;
  };

  const handleHoursChange = (
    index: number,
    day: keyof Omit<TimesheetEntry, 'engagement' | 'total' | 'log_ids'>,
    value: string,
  ) => {
    const numValue = parseFloat(value) || 0;

    setTimesheetData((prev) => {
      const newData = [...prev];
      newData[index] = {
        ...newData[index],
        [day]: numValue,
      };

      // Recalculate total
      const total =
        newData[index].monday +
        newData[index].tuesday +
        newData[index].wednesday +
        newData[index].thursday +
        newData[index].friday +
        newData[index].saturday +
        newData[index].sunday;

      newData[index].total = total;

      return newData;
    });
  };

  const handleSubmitWeek = async () => {
    setIsSubmitting(true);
    try {
      const submissionData = timesheetData.map((entry) => {
        // Recalculate total_hours from current values
        const total_hours =
          entry.monday +
          entry.tuesday +
          entry.wednesday +
          entry.thursday +
          entry.friday +
          entry.saturday +
          entry.sunday;

        return {
          days: {
            [weekDates[0]]: entry.monday,
            [weekDates[1]]: entry.tuesday,
            [weekDates[2]]: entry.wednesday,
            [weekDates[3]]: entry.thursday,
            [weekDates[4]]: entry.friday,
            [weekDates[5]]: entry.saturday,
            [weekDates[6]]: entry.sunday,
          },
          engagement: entry.engagement,
          log_ids: entry.log_ids,
          total_hours: total_hours,
        };
      });

      await Requests.TimeTracking.updateTimesheet({
        engagements: submissionData,
        week_end: weekDates[6],
        week_start: weekDates[0],
      });

      addAlert({
        title: 'Timesheet submitted successfully',
        type: 'success',
        duration: 5000,
      });

      // Trigger refresh
      triggerRefresh();

      // Refresh data after submission
      fetchTimesheetData();
    } catch (error) {
      console.error('Timesheet submission error:', error);
      addAlert({
        title: 'Error submitting timesheet',
        type: 'error',
        duration: 5000,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="p-4 mt-5 rounded-md text-primary flex items-center justify-center bg-bg-light h-64 border border-border">
        <Spinner className="size-8" />
      </div>
    );
  }

  return (
    <div className="mt-5 bg-bg-light p-5 rounded-md border border-border">
      <div className="mb-6">
        <h3 className="text-primary text-xl font-bold">
          My Timesheet – Week of {currentWeek || 'Loading...'}
        </h3>
      </div>

      <div className="overflow-x-auto rounded-md border border-border">
        <table className="w-full border-collapse">
          <thead className="bg-primary/10">
            <tr>
              <th className="text-center p-3 font-medium text-primary">Engagement</th>
              <th className="text-center p-3 font-medium text-primary">Mon</th>
              <th className="text-center p-3 font-medium text-primary">Tue</th>
              <th className="text-center p-3 font-medium text-primary">Wed</th>
              <th className="text-center p-3 font-medium text-primary">Thu</th>
              <th className="text-center p-3 font-medium text-primary">Fri</th>
              <th className="text-center p-3 font-medium text-primary">Sat</th>
              <th className="text-center p-3 font-medium text-primary">Sun</th>
              <th className="text-center p-3 font-medium text-primary">Total</th>
            </tr>
          </thead>
          <tbody>
            {timesheetData.map((entry, index) => (
              <tr
                key={index}
                className={`hover:bg-muted/50 border-border-muted ${index === timesheetData.length - 1 ? '' : 'border-b'}`}
              >
                <td className="p-3 font-medium text-center capitalize text-text-muted py-8">
                  {entry.engagement}
                </td>
                <td className="p-3 text-center py-8">
                  <Input
                    type="number"
                    step="0.5"
                    min="0"
                    max="24"
                    value={entry.monday}
                    onChange={(e) => handleHoursChange(index, 'monday', e.target.value)}
                    className="w-20 text-center mx-auto border-border-muted text-text-muted focus-within:ring-[#E6F4F4]"
                  />
                </td>
                <td className="p-3 text-center py-8">
                  <Input
                    type="number"
                    step="0.5"
                    min="0"
                    max="24"
                    value={entry.tuesday}
                    onChange={(e) => handleHoursChange(index, 'tuesday', e.target.value)}
                    className="w-20 text-center mx-auto border-border-muted text-text-muted focus-within:ring-[#E6F4F4]"
                  />
                </td>
                <td className="p-3 text-center py-8">
                  <Input
                    type="number"
                    step="0.5"
                    min="0"
                    max="24"
                    value={entry.wednesday}
                    onChange={(e) => handleHoursChange(index, 'wednesday', e.target.value)}
                    className="w-20 text-center mx-auto border-border-muted text-text-muted focus-within:ring-[#E6F4F4]"
                  />
                </td>
                <td className="p-3 text-center py-8">
                  <Input
                    type="number"
                    step="0.5"
                    min="0"
                    max="24"
                    value={entry.thursday}
                    onChange={(e) => handleHoursChange(index, 'thursday', e.target.value)}
                    className="w-20 text-center mx-auto border-border-muted text-text-muted focus-within:ring-[#E6F4F4]"
                  />
                </td>
                <td className="p-3 text-center py-8">
                  <Input
                    type="number"
                    step="0.5"
                    min="0"
                    max="24"
                    value={entry.friday}
                    onChange={(e) => handleHoursChange(index, 'friday', e.target.value)}
                    className="w-20 text-center mx-auto border-border-muted text-text-muted focus-within:ring-[#E6F4F4]"
                  />
                </td>
                <td className="p-3 text-center py-8">
                  <Input
                    type="number"
                    step="0.5"
                    min="0"
                    max="24"
                    value={entry.saturday}
                    onChange={(e) => handleHoursChange(index, 'saturday', e.target.value)}
                    className="w-20 text-center mx-auto border-border-muted text-text-muted focus-within:ring-[#E6F4F4]"
                  />
                </td>
                <td className="p-3 text-center py-8">
                  <Input
                    type="number"
                    step="0.5"
                    min="0"
                    max="24"
                    value={entry.sunday}
                    onChange={(e) => handleHoursChange(index, 'sunday', e.target.value)}
                    className="w-20 text-center mx-auto border-border-muted text-text-muted focus-within:ring-[#E6F4F4]"
                  />
                </td>
                <td className="p-3 text-center font-medium text-text-muted py-8">
                  {entry.total.toFixed(1)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {timesheetData.length === 0 && (
        <div className="text-center py-8 text-muted-foreground">
          No timesheet entries found for this week.
        </div>
      )}

      <div className="flex justify-between mt-6">
        <Button
          onClick={() => setIsManageLogsOpen(true)}
          className="bg-primary hover:bg-primary/90 duration-300 transition-all hover:translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed dark:text-white"
        >
          <Settings />
          Manage Entries
        </Button>

        <Button
          onClick={handleSubmitWeek}
          disabled={isSubmitting || timesheetData.length === 0}
          className="bg-primary hover:bg-primary/90 duration-300 transition-all hover:translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed dark:text-white"
        >
          {isSubmitting ? 'Submitting...' : 'Submit Week'}
        </Button>
      </div>

      <ManageLogsDialog
        open={isManageLogsOpen}
        onOpenChange={setIsManageLogsOpen}
        weekDates={weekDates}
        timesheetData={timesheetData}
        onRefresh={() => {
          triggerRefresh();
          fetchTimesheetData();
        }}
      />
    </div>
  );
}

export default MyTimesheet;
