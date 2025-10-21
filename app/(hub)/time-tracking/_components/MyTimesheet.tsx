import Requests from '@/lib/api';
import { useEffect, useState } from 'react';

function MyTimesheet() {
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const getAllLogs = async () => {
      setIsLoading(true);
      try {
        const res = await Requests.TimeTracking.getAllLogs();
        // console.log(res);
      } catch (error) {
        // console.log(error);
      } finally {
        setIsLoading(false);
      }
    };

    getAllLogs();
  }, []);

  const [currentWeek, setCurrentWeek] = useState('');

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

      // Format dates
      const formatDate = (date: Date) => {
        const day = date.getDate().toString().padStart(2, '0');
        const month = date.toLocaleString('en-US', { month: 'short' });
        const year = date.getFullYear();
        return { day, month, year };
      };

      const sundayFormatted = formatDate(sunday);
      const saturdayFormatted = formatDate(saturday);

      // Create week string
      const weekString = `${sundayFormatted.day} ${sundayFormatted.month} – ${saturdayFormatted.day} ${saturdayFormatted.month} ${saturdayFormatted.year}`;

      setCurrentWeek(weekString);
    };

    getCurrentWeek();
  }, []);

  return (
    <div className="mt-5 bg-bg-light p-5 rounded-md">
      <h3 className="text-primary text-xl font-bold">
        My Timesheet – Week of {currentWeek || 'Loading...'}
      </h3>
    </div>
  );
}

export default MyTimesheet;
