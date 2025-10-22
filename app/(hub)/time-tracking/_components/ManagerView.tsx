import LoadingSpinner from '@/components/ui/LoadingSpinner';
import Requests from '@/lib/api';
import { useEffect, useState } from 'react';

import ManagerDashboard from './ManagerDashboard';
import TimesheetTable from './TimesheetTable';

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

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);

        // Fetch company users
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

  return (
    <div className="mt-8">
      {isLoading ? (
        <div className="p-4 mt-5 rounded-md flex items-center justify-center">
          <LoadingSpinner />
        </div>
      ) : (
        <>
          <TimesheetTable
            logs={logs}
            setLogs={setLogs}
            users={users}
            getUserName={getUserName}
            getWeekEnding={getWeekEnding}
          />
          <ManagerDashboard logs={logs} getWeekEnding={getWeekEnding} />
        </>
      )}
    </div>
  );
}

export default ManagerView;
