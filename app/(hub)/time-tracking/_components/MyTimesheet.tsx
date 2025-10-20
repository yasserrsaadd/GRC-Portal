import Requests from '@/lib/api';
import { useEffect, useState } from 'react';

function MyTimesheet() {
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const getAllLogs = async () => {
      setIsLoading(true);
      try {
        const res = await Requests.TimeTracking.getAllLogs();
        console.log(res);
      } catch (error) {
        console.log(error);
      } finally {
        setIsLoading(false);
      }
    };

    getAllLogs();
  }, []);

  return (
    <div className="mt-5 bg-bg-lighter p-5 border-border rounded-md">
      <h3 className="text-primary text-xl font-bold">My Timesheet – Week of 06 – 12 Oct 2025</h3>
    </div>
  );
}

export default MyTimesheet;
