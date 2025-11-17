import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Spinner } from '@/components/ui/spinner';
import Requests from '@/lib/api';
import { User, UtilizationData } from '@/lib/types/timetracking.types';

import { useCallback, useEffect, useMemo, useState } from 'react';

const SuperAdminView = () => {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [utilizationData, setUtilizationData] = useState<UtilizationData | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [error, setError] = useState<string | null>(null);

  // Filters
  const [fromDate, setFromDate] = useState<string>('');
  const [toDate, setToDate] = useState<string>('');
  const [searchStaff, setSearchStaff] = useState<string>('');
  const [sortOrder, setSortOrder] = useState<'default' | 'low-to-high' | 'high-to-low'>('default');

  // Format last saved info
  const lastSaved = useMemo(() => {
    if (!utilizationData?.lastRecord) return '';

    const { date, userId } = utilizationData.lastRecord;
    const recordDate = new Date(date);
    const user = users.find((u) => u.id === userId);

    const formattedDate = recordDate.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    } as const);
    const formattedTime = recordDate.toLocaleTimeString('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
    } as const);
    const userName = user?.name || 'Unknown User';

    return `Last saved: ${formattedDate}, ${formattedTime} by ${userName}`;
  }, [utilizationData, users]);

  const fetchUtilizationData = async (from?: string, to?: string): Promise<void> => {
    setIsLoading(true);
    setError(null);
    try {
      const params: { from?: string; to?: string } = {};
      if (from) params.from = from;
      if (to) params.to = to;

      const res = await Requests.TimeTracking.getUtilization(params);

      if (!res || (res.users && res.users.length === 0)) {
        setUtilizationData(null);
        setError('No utilisation data available for the selected date range.');
        setIsLoading(false);
        return;
      }

      setUtilizationData(res);

      // Update dates from response
      if (!from && !to) {
        if (res.weekStart) setFromDate(res.weekStart);
        if (res.weekEnd) setToDate(res.weekEnd);
      }
    } catch (err) {
      setError('Failed to load data. Please try again.');
      setUtilizationData(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const timeoutId = setTimeout(() => {}, 300);
    return () => clearTimeout(timeoutId);
  }, [searchStaff]);

  useEffect(() => {
    fetchUtilizationData();

    // Fetch users
    const fetchUsers = async (): Promise<void> => {
      try {
        const companyUsersRes = await Requests.Auth.getCurrentOrginationUsers(
          1,
          Number.MAX_SAFE_INTEGER,
        );
        const usersData = Array.isArray(companyUsersRes.data)
          ? companyUsersRes.data
          : companyUsersRes.data?.users || [];
        setUsers(usersData);
      } catch (err) {
        console.error('Error fetching users:', err);
      }
    };
    fetchUsers();
  }, []);

  // Handle date changes
  const handleFromDateChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>): void => {
      const newFrom = e.target.value;
      setFromDate(newFrom);

      if (toDate && new Date(newFrom) <= new Date(toDate)) {
        fetchUtilizationData(newFrom, toDate);
      } else if (newFrom) {
        // Fetch with from
        fetchUtilizationData(newFrom);
      }
    },
    [toDate],
  );

  const handleToDateChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>): void => {
      const newTo = e.target.value;
      setToDate(newTo);

      // If fromDate is set
      if (fromDate && new Date(fromDate) <= new Date(newTo)) {
        fetchUtilizationData(fromDate, newTo);
      } else if (newTo) {
        // Fetch with to only
        fetchUtilizationData(undefined, newTo);
      }
    },
    [fromDate],
  );

  const enrichedUsers = useMemo(() => {
    if (!utilizationData?.users) return [];

    return utilizationData.users.map((userData) => {
      const user = users.find((u) => u.id === userData.userId);
      return {
        ...userData,
        userName: user?.name || `User ${userData.userId}`,
        userEmail: user?.email || '',
      };
    });
  }, [utilizationData, users]);

  //filters and sorting
  const filteredAndSortedUsers = useMemo(() => {
    let result = [...enrichedUsers];

    // Filter by staff
    if (searchStaff) {
      result = result.filter((user) =>
        user.userName.toLowerCase().includes(searchStaff.toLowerCase()),
      );
    }

    // Sort by hours
    if (sortOrder === 'low-to-high') {
      result.sort((a, b) => (a.totalHours ?? 0) - (b.totalHours ?? 0));
    } else if (sortOrder === 'high-to-low') {
      result.sort((a, b) => (b.totalHours ?? 0) - (a.totalHours ?? 0));
    }

    return result;
  }, [enrichedUsers, searchStaff, sortOrder]);

  const getGapColor = (gap: number): string => {
    if (gap < 0) return 'text-red-600';
    if (gap === 0) return 'text-text-muted';
    return 'text-green-600';
  };

  return (
    <div className="mt-6 bg-bg-light p-5 border border-border rounded-md transition-all duration-300">
      {isLoading ? (
        <div className="flex justify-center items-center h-64 text-primary">
          <Spinner className="size-8" />
        </div>
      ) : (
        <>
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-primary text-2xl">
              Org-wide Time & Utilisation Analytics
            </h3>
            <div className="text-sm font-medium">
              {lastSaved && <div className="text-text-muted text-sm">{lastSaved}</div>}
            </div>
          </div>

          {/* Filters */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            {/* From Date */}
            <div>
              <Label htmlFor="from-date" className="text-text-muted">
                From Date
              </Label>
              <Input
                id="from-date"
                type="date"
                value={fromDate}
                onChange={handleFromDateChange}
                className="mt-2 text-text-muted border-border-main"
              />
            </div>

            {/* To Date */}
            <div>
              <Label htmlFor="to-date" className="text-text-muted">
                To Date
              </Label>
              <Input
                id="to-date"
                type="date"
                value={toDate}
                onChange={handleToDateChange}
                className="mt-2 text-text-muted border-border-main"
              />
            </div>

            {/* Filter Staff */}
            <div>
              <Label htmlFor="filter-staff" className="text-text-muted">
                Filter Staff
              </Label>
              <div className="relative mt-2">
                <Input
                  id="filter-staff"
                  type="text"
                  value={searchStaff}
                  onChange={(e) => setSearchStaff(e.target.value)}
                  placeholder="Search by name..."
                  className="border-border-main placeholder:text-text-muted"
                />
              </div>
            </div>

            {/* Sort Hours */}
            <div>
              <Label htmlFor="sort-hours" className="text-text-muted">
                Sort by Hours
              </Label>
              <Select
                value={sortOrder}
                onValueChange={(value) => setSortOrder(value as typeof sortOrder)}
              >
                <SelectTrigger
                  id="sort-hours"
                  className="mt-2 w-full border-border-main text-text-muted"
                >
                  <SelectValue placeholder="Default" />
                </SelectTrigger>
                <SelectContent className="border-border bg-background">
                  <SelectItem value="default" className='text-text-muted'>Default</SelectItem>
                  <SelectItem value="low-to-high" className='text-text-muted'>Low to High</SelectItem>
                  <SelectItem value="high-to-low" className='text-text-muted'>High to Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {error && (
            <div className="bg-accent rounded-md p-4 mb-6">
              <p className="text-center text-text-muted">{error}</p>
            </div>
          )}

          {utilizationData && (
            <>
              {/* Cards */}
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
                <div className="text-center border border-border rounded-md text-text-muted p-4">
                  <p className="font-semibold mb-1">Total Hours</p>
                  <p className="text-lg font-bold">
                    {utilizationData.totalHoursAllUsers?.toFixed(1) || '0.0'}
                  </p>
                </div>

                <div className="text-center border border-border rounded-md text-text-muted p-4">
                  <p className="font-semibold mb-1">Avg Hours/Staff</p>
                  <p className="text-lg font-bold">
                    {utilizationData.averageHours?.toFixed(2) || '0.00'}
                  </p>
                </div>

                <div className="text-center border border-border rounded-md text-text-muted p-4">
                  <p className="font-semibold mb-1">Utilisation (Avg)</p>
                  <p className="text-lg font-bold">
                    {utilizationData.averageUtilisation?.toFixed(2) || '0.00'}%
                  </p>
                </div>

                <div className="text-center border border-border rounded-md text-text-muted p-4">
                  <p className="font-semibold mb-1">Baseline (hrs)</p>
                  <p className="text-lg font-bold">{utilizationData.baselineHoursTotal || 0}</p>
                </div>

                <div className="text-center border border-border rounded-md text-text-muted p-4">
                  <p className="font-semibold mb-1">Weeks Covered</p>
                  <p className="text-lg font-bold">{utilizationData.weeksCovered || 0}</p>
                </div>
              </div>

              {/* Table */}
              <div className="overflow-x-auto border border-border rounded-md">
                <table className="min-w-full divide-y divide-muted">
                  <thead className="bg-active-overlay/40 ">
                    <tr className='border-b border-border'>
                      <th className="px-6 py-3 text-center font-medium text-text-muted">
                        Group (Staff)
                      </th>
                      <th className="px-6 py-3 text-center font-medium text-text-muted">Hours</th>
                      <th className="px-6 py-3 text-center font-medium text-text-muted">
                        Baseline Min (hrs)
                      </th>
                      <th className="px-6 py-3 text-center font-medium text-text-muted">
                        Gap to Minimum
                      </th>
                      <th className="px-6 py-3 text-center font-medium text-text-muted">Entries</th>
                      <th className="px-6 py-3 text-center font-medium text-text-muted">
                        Utilisation %
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-muted">
                    {filteredAndSortedUsers.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="px-6 py-4 text-center text-text-muted">
                          No staff data available
                        </td>
                      </tr>
                    ) : (
                      filteredAndSortedUsers.map((user) => (
                        <tr key={user.userId} className="hover:bg-bg-2 border-border">
                          <td className="px-6 py-4 whitespace-nowrap text-center">
                            <div className="text-sm font-medium text-text-muted">
                              {user.userName}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-text-muted text-center">
                            {user.totalHours?.toFixed(1) || '0.0'}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-text-muted text-center">
                            {user.baselineHours || 0}
                          </td>
                          <td
                            className={`px-6 py-4 whitespace-nowrap text-center text-sm font-semibold ${getGapColor(user.gapToMinimum)}`}
                          >
                            {user.gapToMinimum > 0 ? '+' : ''}
                            {user.gapToMinimum?.toFixed(1) || '0.0'}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-text-muted text-center">
                            {user.entries || 0}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-text-muted text-center">
                            {user.utilisationPercent?.toFixed(2) || '0.00'}%
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
};

export default SuperAdminView;
