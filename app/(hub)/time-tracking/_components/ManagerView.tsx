import { Spinner } from '@/components/ui/spinner';
import Requests from '@/lib/api';
import type { Log, User } from '@/lib/types/timetracking.types';
import { useEffect, useState } from 'react';
import ManagerDashboard from './ManagerDashboard';
import TimesheetTable from './TimesheetTable';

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
    const daysToSunday = dayOfWeek === 0 ? 0 : 7 - dayOfWeek;
    const sunday = new Date(date);
    sunday.setDate(date.getDate() + daysToSunday);

    const day = sunday.getDate().toString().padStart(2, '0');
    const month = sunday.toLocaleString('en-US', { month: 'short' });
    const year = sunday.getFullYear();

    return `${day} ${month} ${year}`;
  };

  return (
    <div>
      {isLoading ? (
        <div className="text-primary flex items-center justify-center border border-border rounded-md bg-bg-light h-64">
          <Spinner className="size-8" />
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
