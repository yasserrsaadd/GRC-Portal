"use client";

import { memo, useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAlert } from "@/context/alert-context";
import Requests from "@/lib/api";

export const API_AUDIT = process.env.NEXT_PUBLIC_API_AUDIT;
export const NEXT_PUBLIC_API_TOKEN = process.env.NEXT_PUBLIC_API_TOKEN;



function QuickCapAssignmentComponent({refetchData}: {refetchData: () => void}) {
  const { addAlert} = useAlert();

  const [form, setForm] = useState({
    title: "title",
    description: "discription",
    evidence: null,
    finding_id: "",
    due_at: "",
    priority: "",
    owner_id: "",
  });


  const handleChange = useCallback((field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  }, []);

  const handleCreate = useCallback(async () => {

    // Validate required fields before submitting
    if (
      !form.title ||
      !form.description ||
      !form.finding_id ||
      !form.due_at ||
      !form.priority ||
      !form.owner_id
    ) {
      addAlert({
        title: "Please fill in all required fields.",
        type: "error",
        duration: 4000,
      });
      return;
    }

    setSubmitLoading(true);
    try {
      await Requests.Audit.createRemediation({ ...form });
        addAlert({
          title: "CAP created successfully!",
          type: "success",
          duration: 5000,
        })
      refetchData()
      // alert("CAP created successfully!");
      // getRemediation();
    } catch (er) {
      addAlert({
        title: "An error occurred. Please try again.",
        type: "error",
        duration: 5000,
      })        
      console.log("🚀 ~ aiFuncExposure ~ er:", er);
    } finally {

      setSubmitLoading(false);
    }
  }, [form]);

  const [findingsList, setFindingsList] = useState([]);
  const [users, setUsers] = useState([]);

  const [getLoading, setGetLoading] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);

  const getFinings = async () => {
    setGetLoading(true);
    try {
      const res = await Requests.Audit.getFinings()
      setFindingsList(res.findings);
    } catch (er) {
      addAlert({
        title: "An error occurred fetching findings. Please try again.",
        type: "error",
        duration: 4000,
      })
      // alert("An error occurred. Please try again.");
      console.log("🚀 ~ aiFuncExposure ~ er:", er);
    } finally {
      setGetLoading(false);
    }
  };


  const getUsers = async () => {
    // setGetLoading(true);
    try {
      const res = await Requests.Audit.getUsers();
      setUsers(res);
    } catch (er) {
      addAlert({
        title: "An error occurred fetching users. Please try again.",
        type: "error",
        duration: 4000,
      })
      // alert("An error occurred. Please try again.");
      console.log("🚀 ~ aiFuncExposure ~ er:", er);
    } finally {
      // setGetLoading(false);
    }
  };


  useEffect(() => {
    getUsers();
    getFinings();
  }, []);


  return (
    <div className="p-4 rounded-md flex flex-col gap-4 shadow-sm bg-success-soft">
      <h2 className="font-semibold text-lg">Quick CAP Assignment</h2>
      {/* {JSON.stringify(form)} */}
      <div className="grid grid-cols-5 gap-3 items-end">
        {/* Finding */}
        <div>
          <label className="text-sm font-medium">Select Finding to Address</label>
          <Select disabled={getLoading} onValueChange={(val) => handleChange("finding_id", val)}>
            <SelectTrigger className="bg-section border-strong">
              <SelectValue placeholder="Choose finding..." />
            </SelectTrigger>
            <SelectContent className="bg-page border-strong">
              {findingsList &&findingsList?.map((finding: any) => (
                <SelectItem className="bg-page" key={finding.id} value={finding.id}>
                  {finding.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Owner */}
        <div>
          <label className="text-sm font-medium">Responsible Owner</label>
          <Select disabled={getLoading} onValueChange={(val) => handleChange("owner_id", val)}>
            <SelectTrigger className="bg-section border-strong">
              <SelectValue placeholder="Select owner..." />
            </SelectTrigger>
            <SelectContent className="bg-page border-strong">
              {users && users?.map((user: any) => (
                <SelectItem className="bg-page" key={user.id} value={user.id}>
                  {user.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Priority */}
        <div>
          <label className="text-sm font-medium">Priority</label>
          <Select
            defaultValue={form.priority}
            onValueChange={(val) => handleChange("priority", val)}
          >
            <SelectTrigger className="bg-section border-strong">
              <SelectValue placeholder='Select Priority' />
            </SelectTrigger>
            <SelectContent className="bg-page border-strong">
              <SelectItem className="bg-page" value="High">High</SelectItem>
              <SelectItem className="bg-page" value="Medium">Medium</SelectItem>
              <SelectItem className="bg-page" value="Low">Low</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Due Date */}
        <div>
          <label className="text-sm font-medium">Due Date</label>
          <Input
            className="bg-section border-strong"
            type="date"
            value={form.due_at}
            onChange={(e) => handleChange("due_at", e.target.value)}
          />
        </div>

        {/* Button */}
        <div className="flex justify-end">
          <Button disabled={submitLoading} className="cursor-pointer bg-accent text-white" onClick={handleCreate}>
            Create CAP {submitLoading && <LoadingSpinner />}
          </Button>
        </div>
      </div>
    </div>
  );
}

export default memo(QuickCapAssignmentComponent);
QuickCapAssignmentComponent.displayName = "QuickCapAssignment";
