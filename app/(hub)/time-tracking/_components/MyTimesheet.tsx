import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { useAlert } from '@/context/alert-context';
import Requests from '@/lib/api';
import { TimesheetEntry } from '@/lib/types/timetracking.types';
import { useEffect, useState } from 'react';

function MyTimesheet() {
  const { addAlert } = useAlert();
  const [isLoading, setIsLoading] = useState(false);
  const [timesheetData, setTimesheetData] = useState<TimesheetEntry[]>([]);
  const [currentWeek, setCurrentWeek] = useState('');

  useEffect(() => {
    const getAllLogs = async () => {
      setIsLoading(true);
      try {
        const res = await Requests.TimeTracking.getAllLogs();

        // Map API
        const mappedData = res.map((log: any) => ({
          engagement: log.engagement || 'Unknown Project',
          monday: 0.0,
          tuesday: 0.0,
          wednesday: 0.0,
          thursday: 0.0,
          friday: 0.0,
          saturday: 0.0,
          sunday: 0.0,
          total: parseFloat(log.hours_worked) || 0,
        }));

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

    getAllLogs();
  }, []);

  useEffect(() => {
    const getCurrentWeek = () => {
      const today = new Date();
      const dayOfWeek = today.getDay();
      const daysToSunday = dayOfWeek;
      const daysToSaturday = 6 - dayOfWeek;
      const sunday = new Date(today);
      sunday.setDate(today.getDate() - daysToSunday);
      const saturday = new Date(today);
      saturday.setDate(today.getDate() + daysToSaturday);

      const formatDate = (date: Date) => {
        const day = date.getDate().toString().padStart(2, '0');
        const month = date.toLocaleString('en-US', { month: 'short' });
        const year = date.getFullYear();
        return { day, month, year };
      };

      const sundayFormatted = formatDate(sunday);
      const saturdayFormatted = formatDate(saturday);

      const weekString = `${sundayFormatted.day} ${sundayFormatted.month} – ${saturdayFormatted.day} ${saturdayFormatted.month} ${saturdayFormatted.year}`;

      setCurrentWeek(weekString);
    };

    getCurrentWeek();
  }, []);

  const handleHoursChange = (
    index: number,
    day: keyof Omit<TimesheetEntry, 'engagement' | 'total'>,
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

  const handleSubmitWeek = () => {
    //
  };

  if (isLoading) {
    return (
      <div className="p-4 mt-5 rounded-md flex items-center justify-center bg-bg-light">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="mt-5 bg-bg-light p-5 rounded-md border border-border-muted">
      <div className="mb-6">
        <h3 className="text-primary text-xl font-bold">
          My Timesheet – Week of {currentWeek || 'Loading...'}
        </h3>
      </div>

      <div className="overflow-x-auto rounded-md border border-border-muted">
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
                    className="w-16 text-center mx-auto border-border-muted text-text-muted focus-within:ring-[#E6F4F4]"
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
                    className="w-16 text-center mx-auto border-border-muted text-text-muted focus-within:ring-[#E6F4F4]"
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
                    className="w-16 text-center mx-auto border-border-muted text-text-muted focus-within:ring-[#E6F4F4]"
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
                    className="w-16 text-center mx-auto border-border-muted text-text-muted focus-within:ring-[#E6F4F4]"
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
                    className="w-16 text-center mx-auto border-border-muted text-text-muted focus-within:ring-[#E6F4F4]"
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
                    className="w-16 text-center mx-auto border-border-muted text-text-muted focus-within:ring-[#E6F4F4]"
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
                    className="w-16 text-center mx-auto border-border-muted text-text-muted focus-within:ring-[#E6F4F4]"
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

      <div className="flex justify-end mt-6">
        <Button
          onClick={handleSubmitWeek}
          className="bg-primary hover:bg-primary/90 duration-300 transition-all hover:translate-y-0.5"
        >
          Submit Week
        </Button>
      </div>
    </div>
  );
}

export default MyTimesheet;
