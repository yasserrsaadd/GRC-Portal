"use client";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Spinner } from "@/components/ui/spinner";
import { useAlert } from "@/context/alert-context";
import Requests from "@/lib/api";
import { memo, useCallback, useEffect, useState } from "react";
import CapEditModal from "../components/CapEditModal";
import CapReviewModal from "../components/CapReviewModal";
import CapTableRow from "./CapTableRow";

interface CapSummaryProps {
  all?: number;
  in_progress?: number;
  overdue?: number;
  high_priority?: number;
  due_this_week?: number;
}

function CapRegisterComponent({ refetchState }: { refetchState?: boolean }) {
  const { addAlert } = useAlert();



  const [quries, setQuries] = useState("");
  const [remediation, setRemediation] = useState<any[]>([]);
  const [getLoading, setGetLoading] = useState(false);

  const [loading, setLoading] = useState(false);

  const [open, setOpen] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [data, setData] = useState({});
  const [users, setUsers] = useState([]);

  const [followUpDetails, setFollowUpDetails] = useState<CapSummaryProps>({});

  const getRemediation = useCallback(async () => {
    setGetLoading(true);
    try {
      const res = await Requests.Audit.getRemediation(quries);
      setRemediation(res.remediations);
      setFollowUpDetails(res.summary);
    } catch (er) {
      console.log("🚀 ~ aiFuncExposure ~ er:", er);
      addAlert({
        title: "An error occurred. Please try again.",
        type: "error",
        duration: 5000,
      })
    } finally {
      setGetLoading(false);
    }
  }, [quries]);


  // Selection state for CAPs
  const [selectedCAPs, setSelectedCAPs] = useState<number[]>([]);
  // Handle individual checkbox change
  const handleCapSelect = (capId: number, checked: boolean) => {
    setSelectedCAPs((prev) =>
      checked ? [...prev, capId] : prev.filter((id) => id !== capId)
    );
  };



  const getUsers = async () => {
    setGetLoading(true);
    try {
      const res = await Requests.Audit.getUsers();
      console.log("🚀 ~ getUsers ~ res:", res)
      setUsers(res);
    } catch (er) {
      // alert("An error occurred. Please try again.");
      addAlert({
        title: "An error occurred. Please try again." + er,
        type: "error",
        duration: 5000,
      })
    } finally {
      setGetLoading(false);
    }
  };


  useEffect(() => {
    getUsers();
  }, []);

  useEffect(() => {
    getRemediation();
  }, [refetchState, getRemediation]);


  const handleUpdate = async (status: string) => {
    if (status === 'delete') {
      handleDelete()
      return;
    }
    const remediationsIds = {
      remediation_ids: selectedCAPs,
      status: status,
    };
    setLoading(true);

    try {
      await Requests.Audit.updateRemediationStatus(remediationsIds);
      addAlert({
        title: `CAPs marked as ${status}`,
        type: "success",
        duration: 5000,
      })
      getRemediation();
      setSelectedCAPs([]);
    } catch (er) {
      addAlert({
        title: "An error occurred. Please try again.",
        type: "error",
        duration: 5000,
      })
      console.log("🚀 ~ aiFuncExposure ~ er:", er);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    const remediationsIds = { remediation_ids: selectedCAPs };

    setLoading(true);
    try {
      await Requests.Audit.deleteRemediations(remediationsIds);
      addAlert({
        title: `Selected CAPs deleted`,
        type: "success",
        duration: 5000,
      })
      getRemediation();
      setSelectedCAPs([]);
    } catch (er) {
      console.log("🚀 ~ handleDelete ~ er:", er);
      addAlert({
        title: "An error occurred. Please try again.",
        type: "error",
        duration: 5000,
      })
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 border border-border-muted rounded-md mt-4">
      <h2 className="font-semibold text-lg mb-4">CAP Register</h2>

      {/* Tabs */}
      <div className="flex justify-between w-full border-b border-border-muted mb-3 pb-3">
        <div className="flex gap-4 pb-2">
          <button disabled={getLoading} onClick={() => setQuries('')} className={`${quries == '' ? 'bg-primary text-white' : 'border-2 border-border-muted'} rounded-sm px-2 cursor-pointer`}>
            All ({remediation.length})
          </button>
          <button disabled={getLoading}
            onClick={() => setQuries("?filter=overdue")}
            className={`${quries.includes('overdue') ? 'bg-primary text-white' : 'border-2 border-border-muted'} px-2 py-1 rounded-sm cursor-pointer`}>Overdue ({followUpDetails.overdue})</button>
          <button disabled={getLoading}
            onClick={() => {
              setQuries("?filter=high_priority");
            }} className={`${quries.includes('high_priority') ? 'bg-primary text-white' : 'border-2 border-border-muted'} px-2 py-1 rounded-sm cursor-pointer`}>High Priority ({followUpDetails.high_priority})</button>
          <button disabled={getLoading}
            onClick={() => {
              setQuries("?filter=due_this_week");
            }}
            className={`${quries.includes('due_this_week') ? 'bg-primary text-white' : 'border-2 border-border-muted'} px-2 py-1 rounded-sm cursor-pointer`}>Due This Week ({followUpDetails.due_this_week})</button>
        </div>

        <div className="flex">
          {loading ? <Spinner /> :

            <Select
              disabled={selectedCAPs.length === 0 || loading}
              onValueChange={(val) => handleUpdate(val)}
            >
              <SelectTrigger className="bg-section border-border-muted">
                <SelectValue placeholder="Choose action..." />
              </SelectTrigger>
              <SelectContent className="bg-bg-1 border-border-muted">

                <SelectItem className="bg-bg-1" value={'In Progress'}>
                  Mark as In Progress
                </SelectItem>

                <SelectItem className="bg-bg-1" value={'Completed'}>
                  Mark as Completed
                </SelectItem>

                <SelectItem className="bg-bg-1" value={'delete'}>
                  Delete Selected
                </SelectItem>
              </SelectContent>
            </Select>
          }
          {/* <label className="text-sm font-medium"> Bulk Actions</label> */}
        </div>



      </div>
      {open && (
        <CapReviewModal
          close={() => setOpen(false)}
          data={data}
          openEdit={() => {
            setOpen(false);
            setOpenEdit(true);
          }}
        />
      )}
      {openEdit && (
        <CapEditModal
          users={users}
          getRemediation={getRemediation}
          close={() => setOpenEdit(false)}
          data={data}
        // openEdit={() => {}}
        />
      )}
      {/* Table */}
      <div className="overflow-x-auto">
        {getLoading && <Spinner />}
        <table className="w-full text-sm">
          <thead className="text-left">
            <tr>
              <th>
                Select
                {/* <input
                  onChange={(e) => handleSelectAll(e.target.checked)}
                  checked={selectedCAPs.length === remediation.length && remediation.length > 0} 
                 type="checkbox" /> */}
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
            {getLoading ?
              <tr>
                <td colSpan={10} className="text-center py-10">
                </td>
              </tr>
              :
              <>
                {remediation && remediation?.map((row) => (
                  <CapTableRow handleCapSelect={handleCapSelect} key={row.id} {...row} setData={setData} setOpen={setOpen} setOpenEdit={setOpenEdit} />
                ))}
              </>
            }
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default memo(CapRegisterComponent);
CapRegisterComponent.displayName = "CapRegister";
