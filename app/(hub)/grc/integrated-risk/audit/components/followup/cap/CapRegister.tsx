"use client";

import { memo, useCallback, useEffect, useState } from "react";
import CapTableRow from "./CapTableRow";
import axios from "axios";
import { API_AUDIT, NEXT_PUBLIC_API_TOKEN } from "./QuickCapAssignment";
import LoadingSpinner from "@/components/ui/LoadingSpinner";

function CapRegisterComponent({ refetchState }: { refetchState?: boolean }) {
  const [quries, setQuries] = useState("");
  const [remediation, setRemediation] = useState<any[]>([]);
  const [getLoading, setGetLoading] = useState(false);


  const getRemediation = useCallback(async () => {
    setGetLoading(true);
    try {
      const res = await axios.get(
        `${API_AUDIT}/remediations${quries}`,
        {
          headers: { Authorization: `Bearer ${NEXT_PUBLIC_API_TOKEN}` }
        }
      );
      setRemediation(res.data.remediations);
      // setRemediationDetails(res.data);
      // setFollowUpDetails(res.data.summary);
    } catch (er) {
      console.log("🚀 ~ aiFuncExposure ~ er:", er);
    } finally {
      setGetLoading(false);
    }
  }, [quries]);

  useEffect(() => {
    getRemediation();
  }, [refetchState, getRemediation]);

  return (
    <div className="p-4 bg-white border rounded-md mt-4">
      <h2 className="font-semibold text-lg mb-4">CAP Register</h2>

      {/* Tabs */}
      <div className="flex gap-4 border-b pb-2 mb-4">
        <button disabled={getLoading} onClick={() => setQuries('')} className={`${quries == ''? 'bg-accent text-primary':'border-2 border-strong'} rounded-sm px-2 cursor-pointer`}>
          All (4)
        </button>
        <button disabled={getLoading}
          onClick={() => setQuries("?filter=overdue")}
          className={`${quries.includes('overdue') ? 'bg-accent text-primary':'border-2 border-strong'} px-2 py-1 rounded-sm cursor-pointer`}>Overdue (1)</button>
        <button disabled={getLoading}
          onClick={() => {
            setQuries("?filter=high_priority");
          }} className={`${quries.includes('high_priority') ? 'bg-accent text-primary':'border-2 border-strong'} px-2 py-1 rounded-sm cursor-pointer`}>High Priority (2)</button>
        <button disabled={getLoading}
          onClick={() => {
            setQuries("?filter=due_this_week");
          }}
          className={`${quries.includes('due_this_week') ? 'bg-accent text-primary':'border-2 border-strong'} px-2 py-1 rounded-sm cursor-pointer`}>Due This Week (1)</button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        {getLoading && <LoadingSpinner />}
        <table className="w-full text-sm">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th>
                <input type="checkbox" />
              </th>
              <th>CAP ID</th>
              <th>Description</th>
              <th>Owner</th>
              <th>Priority</th>
              <th>Due Date</th>
              <th>Last F/U</th>
              <th>Next F/U</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {remediation && remediation?.map((row) => (
              <CapTableRow key={row.id} {...row} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default memo(CapRegisterComponent);
CapRegisterComponent.displayName = "CapRegister";
