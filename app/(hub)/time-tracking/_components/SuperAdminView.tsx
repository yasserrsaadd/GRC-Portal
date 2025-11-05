// import { Spinner } from '@/components/ui/spinner';
// import { useAlert } from '@/context/alert-context';
// import Requests from '@/lib/api';
// import { User } from '@/lib/types';
// import { useEffect, useState } from 'react';

// const SuperAdminView = () => {
//   const { addAlert } = useAlert();
//   const [isLoading, setIsLoading] = useState(false);
//   const [users, setUsers] = useState<User[]>([]);

//   useEffect(() => {
//     const getUtilizationData = async () => {
//       setIsLoading(true);
//       try {
//         const res = await Requests.TimeTracking.getUtilization();
//         console.log(res);
//         // Fetch company users
//         const companyUsersRes = await Requests.Auth.getCurrentOrginationUsers(
//           1,
//           Number.MAX_SAFE_INTEGER,
//         );
//         console.log(companyUsersRes);

//         // Ensure users is an array
//         const usersData = Array.isArray(companyUsersRes.data)
//           ? companyUsersRes.data
//           : companyUsersRes.data?.users || [];
//         setUsers(usersData);
//         console.log('users', users);
//       } catch (error) {
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     getUtilizationData();
//   }, []);

//   if (isLoading)
//     return (
//       <div className="text-center text-primary flex justify-center items-center">
//         <Spinner className="size-8" />
//       </div>
//     );

//   return (
//     <div className="mt-6 bg-bg-light p-5 border border-border rounded-md">
//       <div>
//         <h3 className="font-semibold text-primary text-xl">
//           Org-wide Time & Utilisation Analytics
//         </h3>

//         <div className="mt-5">
//           <div>selects</div>
//           <div>cards</div>
//           <div>table</div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SuperAdminView;

import { ArrowUpDown, Calendar, Search } from 'lucide-react';
import { useMemo, useState } from 'react';

//data
const mockUtilizationData = {
  averageHours: 28.75,
  averageUtilisation: 63.89,
  baselineHoursTotal: 90,
  lastRecord: {
    date: '2025-11-05T19:47:32.947277',
    userId: 120,
  },
  totalHoursAllUsers: 57.5,
  users: [
    {
      baselineHours: 45,
      entries: 3,
      gapToMinimum: -38.5,
      totalHours: 6.5,
      userId: 117,
      utilisationPercent: 14.44,
    },
    {
      baselineHours: 45,
      entries: 13,
      gapToMinimum: 6.0,
      totalHours: 51.0,
      userId: 120,
      utilisationPercent: 113.33,
    },
  ],
  weekEnd: '2025-11-09',
  weekStart: '2025-11-03',
  weeksCovered: 1,
};

const mockUsers = [
  { id: 117, name: 'Islam Hany', email: 'islam01jul2000@gmail.com' },
  { id: 120, name: 'Mohamed Ismail', email: 'mohamed.ismail@levelupesg.co' },
  { id: 51, name: 'Islam Hany', email: 'islam.hany@levelupesg.co' },
  { id: 172, name: 'Aya Marei', email: 'aya.marei@levelupesg.co' },
];

const SuperAdminView = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [utilizationData, setUtilizationData] = useState(mockUtilizationData);
  const [users, setUsers] = useState(mockUsers);

  // Filters
  const [fromDate, setFromDate] = useState('2025-11-03');
  const [toDate, setToDate] = useState('2025-11-09');
  const [searchStaff, setSearchStaff] = useState('');
  const [sortOrder, setSortOrder] = useState('default');

  // user data
  const enrichedUsers = useMemo(() => {
    return utilizationData.users.map((userData) => {
      const user = users.find((u) => u.id === userData.userId);
      return {
        ...userData,
        userName: user?.name || `User ${userData.userId}`,
        userEmail: user?.email || '',
      };
    });
  }, [utilizationData.users, users]);

  // filters and sorting
  const filteredAndSortedUsers = useMemo(() => {
    let result = [...enrichedUsers];

    // Filter staff name
    if (searchStaff) {
      result = result.filter((user) =>
        user.userName.toLowerCase().includes(searchStaff.toLowerCase()),
      );
    }

    // Sort by hours
    if (sortOrder === 'low-to-high') {
      result.sort((a, b) => a.totalHours - b.totalHours);
    } else if (sortOrder === 'high-to-low') {
      result.sort((a, b) => b.totalHours - a.totalHours);
    }

    return result;
  }, [enrichedUsers, searchStaff, sortOrder]);

  const getGapColor = (gap: number) => {
    if (gap < 0) return 'text-red-600';
    if (gap === 0) return 'text-gray-700';
    return 'text-green-600';
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="mt-6 bg-bg-light p-5 border border-gray-200 rounded-md">
      <h3 className="font-bold text-primary text-xl mb-6">Org-wide Time & Utilisation Analytics</h3>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {/* From Date */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">From Date</label>
          <div className="relative">
            <input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <Calendar className="absolute right-3 top-2.5 h-5 w-5 text-gray-400 pointer-events-none" />
          </div>
        </div>

        {/* To Date */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">To Date</label>
          <div className="relative">
            <input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <Calendar className="absolute right-3 top-2.5 h-5 w-5 text-gray-400 pointer-events-none" />
          </div>
        </div>

        {/* Filter Staff */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Filter Staff</label>
          <div className="relative">
            <input
              type="text"
              value={searchStaff}
              onChange={(e) => setSearchStaff(e.target.value)}
              placeholder="Search by name..."
              className="w-full px-3 py-2 pl-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
          </div>
        </div>

        {/* Sort Hours */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Sort by Hours</label>
          <div className="relative">
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none"
            >
              <option value="default">Default</option>
              <option value="low-to-high">Low to High</option>
              <option value="high-to-low">High to Low</option>
            </select>
            <ArrowUpDown className="absolute right-3 top-2.5 h-5 w-5 text-gray-400 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-gray-600 mb-1">Total Hours</p>
          <p className="text-2xl font-bold text-gray-900">
            {utilizationData.totalHoursAllUsers.toFixed(1)}
          </p>
        </div>

        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
          <p className="text-sm text-gray-600 mb-1">Avg Hours/Staff</p>
          <p className="text-2xl font-bold text-gray-900">
            {utilizationData.averageHours.toFixed(2)}
          </p>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <p className="text-sm text-gray-600 mb-1">Utilisation (Avg)</p>
          <p className="text-2xl font-bold text-gray-900">
            {utilizationData.averageUtilisation.toFixed(2)}%
          </p>
        </div>

        <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
          <p className="text-sm text-gray-600 mb-1">Baseline (hrs)</p>
          <p className="text-2xl font-bold text-gray-900">{utilizationData.baselineHoursTotal}</p>
        </div>

        <div className="bg-pink-50 border border-pink-200 rounded-lg p-4">
          <p className="text-sm text-gray-600 mb-1">Weeks Covered</p>
          <p className="text-2xl font-bold text-gray-900">{utilizationData.weeksCovered}</p>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto border border-gray-200 rounded-lg">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Group (Staff)
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Hours
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Baseline Min (hrs)
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Gap to Minimum
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Entries
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Utilisation %
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredAndSortedUsers.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-4 text-center text-gray-500">
                  No data available
                </td>
              </tr>
            ) : (
              filteredAndSortedUsers.map((user) => (
                <tr key={user.userId} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{user.userName}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {user.totalHours.toFixed(1)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {user.baselineHours}
                  </td>
                  <td
                    className={`px-6 py-4 whitespace-nowrap text-sm font-semibold ${getGapColor(user.gapToMinimum)}`}
                  >
                    {user.gapToMinimum > 0 ? '+' : ''}
                    {user.gapToMinimum.toFixed(1)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {user.entries}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {user.utilisationPercent.toFixed(2)}%
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SuperAdminView;
