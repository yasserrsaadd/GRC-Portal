"use client";

import { memo, useCallback, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

function QuickCapAssignmentComponent() {
  const [form, setForm] = useState({
    finding: "",
    owner: "",
    priority: "High",
    dueDate: "",
  });

  const handleChange = useCallback((field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  }, []);

  const handleCreate = useCallback(() => {
    console.log("CAP Created:", form);
  }, [form]);

  return (
    <div className="p-4 bg-blue-50 rounded-md flex flex-col gap-4">
      <h2 className="font-semibold text-lg">Quick CAP Assignment</h2>
      <div className="grid grid-cols-5 gap-3 items-end">
        {/* Finding */}
        <div>
          <label className="text-sm font-medium">Select Finding to Address</label>
          <Select onValueChange={(val) => handleChange("finding", val)}>
            <SelectTrigger>
              <SelectValue placeholder="Choose finding..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="FND-2025-01">FND-2025-01</SelectItem>
              <SelectItem value="FND-2025-02">FND-2025-02</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Owner */}
        <div>
          <label className="text-sm font-medium">Responsible Owner</label>
          <Select onValueChange={(val) => handleChange("owner", val)}>
            <SelectTrigger>
              <SelectValue placeholder="Select owner..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="smith">J. Smith</SelectItem>
              <SelectItem value="johnson">M. Johnson</SelectItem>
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
              <SelectValue />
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
            value={form.dueDate}
            onChange={(e) => handleChange("dueDate", e.target.value)}
          />
        </div>

        {/* Button */}
        <div className="flex justify-end">
          <Button className="bg-blue-600 text-white" onClick={handleCreate}>
            Create CAP
          </Button>
        </div>
      </div>
    </div>
  );
}

export default memo(QuickCapAssignmentComponent);
QuickCapAssignmentComponent.displayName = "QuickCapAssignment";
