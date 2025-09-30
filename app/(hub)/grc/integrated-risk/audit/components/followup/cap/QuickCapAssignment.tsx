"use client";

import { memo, useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import axios from "axios";
import LoadingSpinner from "@/components/ui/LoadingSpinner";

export const API_AUDIT = process.env.NEXT_PUBLIC_API_AUDIT;
export const NEXT_PUBLIC_API_TOKEN = process.env.NEXT_PUBLIC_API_TOKEN;



function QuickCapAssignmentComponent({refetchData}: {refetchData: () => void}) {
  const [form, setForm] = useState({
    title: "title",
    description: "discription",
    evidence: null,
    finding_id: "",
    due_at: "",
    priority: "",
    owner_id: "",
  });


  const showAlert = (message: string) => {
    alert(message);
  }


  const handleChange = useCallback((field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  }, []);

  const handleCreate = useCallback(async () => {
    setSubmitLoading(true);
    try {
      const res = await axios.post(
        `${API_AUDIT}/remediations`,
        { ...form },
        {
          headers: { Authorization: `Bearer ${NEXT_PUBLIC_API_TOKEN}` }
        }
      );
      showAlert("CAP created successfully!");
      refetchData()
      // alert("CAP created successfully!");
      // getRemediation();
    } catch (er) {
        showAlert("An error occurred. Please try again.");
      console.log("🚀 ~ aiFuncExposure ~ er:", er);
      alert("An error occurred. Please try again.");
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
      const res = await axios.get(`${API_AUDIT}/findings`,
        {
          headers: { Authorization: `Bearer ${NEXT_PUBLIC_API_TOKEN}` }
        }
      );
      console.log("🚀 ~ getFinings ~ res:", res.data.findings);
      setFindingsList(res.data.findings);
    } catch (er) {
      // alert("An error occurred. Please try again.");
      console.log("🚀 ~ aiFuncExposure ~ er:", er);
    } finally {
      setGetLoading(false);
    }
  };


  const getUsers = async () => {
    setGetLoading(true);
    try {
      const res = await axios.get(`${API_AUDIT}/suggestions/users`, {
        headers: { Authorization: `Bearer ${NEXT_PUBLIC_API_TOKEN}` }
      });
      console.log("🚀 ~ getFinings ~ res:", res.data.findings);
      setUsers(res.data);
    } catch (er) {
      // alert("An error occurred. Please try again.");
      console.log("🚀 ~ aiFuncExposure ~ er:", er);
    } finally {
      setGetLoading(false);
    }
  };


  useEffect(() => {
    getUsers();
    getFinings();
  }, []);


  return (
    <div className="p-4 bg-blue-50 rounded-md flex flex-col gap-4">
      <h2 className="font-semibold text-lg">Quick CAP Assignment</h2>
      {/* {JSON.stringify(form)} */}
      <div className="grid grid-cols-5 gap-3 items-end">
        {/* Finding */}
        <div>
          <label className="text-sm font-medium">Select Finding to Address</label>
          <Select onValueChange={(val) => handleChange("finding_id", val)}>
            <SelectTrigger>
              <SelectValue placeholder="Choose finding..." />
            </SelectTrigger>
            <SelectContent>
              {findingsList.map((finding: any) => (
                <SelectItem key={finding.id} value={finding.id}>
                  {finding.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Owner */}
        <div>
          <label className="text-sm font-medium">Responsible Owner</label>
          <Select onValueChange={(val) => handleChange("owner_id", val)}>
            <SelectTrigger>
              <SelectValue placeholder="Select owner..." />
            </SelectTrigger>
            <SelectContent>
              {users.map((user: any) => (
                <SelectItem key={user.id} value={user.id}>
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
            <SelectTrigger>
              <SelectValue placeholder='Select Priority' />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="High">High</SelectItem>
              <SelectItem value="Medium">Medium</SelectItem>
              <SelectItem value="Low">Low</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Due Date */}
        <div>
          <label className="text-sm font-medium">Due Date</label>
          <Input
            type="date"
            value={form.due_at}
            onChange={(e) => handleChange("due_at", e.target.value)}
          />
        </div>

        {/* Button */}
        <div className="flex justify-end">
          <Button disabled={submitLoading} className="bg-accent text-white" onClick={handleCreate}>
            Create CAP {submitLoading && <LoadingSpinner />}
          </Button>
        </div>
      </div>
    </div>
  );
}

export default memo(QuickCapAssignmentComponent);
QuickCapAssignmentComponent.displayName = "QuickCapAssignment";
