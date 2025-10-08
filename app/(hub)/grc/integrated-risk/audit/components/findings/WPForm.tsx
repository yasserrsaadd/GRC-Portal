"use client";

import { FiUpload } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

export default function WPForm() {
  return (
    <div className="flex flex-col gap-4 py-2">
      {/* Stage Folder */}
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium">Stage Folder</label>
        <Select>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="B - Fieldwork" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="fieldwork">B - Fieldwork</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Reference */}
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium">Reference</label>
        <Input placeholder="e.g., B-12" />
      </div>

      {/* Title */}
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium">Title</label>
        <Input placeholder="Enter Title" />
      </div>

      {/* Note */}
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium">Note</label>
        <Textarea placeholder="Notes / Samples" />
      </div>

      {/* Upload File */}
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium">Upload File</label>
        <div className="flex items-center justify-center w-full border border-dashed rounded-md p-6 cursor-pointer hover:bg-gray-50">
          <FiUpload className="w-6 h-6 text-gray-500" />
          <span className="ml-2 text-sm text-gray-500">Upload File</span>
        </div>
      </div>

      {/* Sampling Helper */}
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium">Sampling Helper</label>
        <div className="flex items-center gap-2">
          <Input placeholder="5" className="w-16" />
          <Input placeholder="95" className="w-16" />
          <Input placeholder="5" className="w-16" />
          <Button size="sm" className="bg-teal-600">
            Calc Size
          </Button>
        </div>
        <p className="text-sm text-gray-500">Calculated size: 5</p>
        <Textarea placeholder="Paste or generate sample list here" />
      </div>

      {/* Audit Lead + Date */}
      <div className="flex items-center gap-4">
        <div className="flex flex-col gap-2 flex-1">
          <label className="text-sm font-medium">Audit Lead</label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select Lead" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="lead1">Lead 1</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-col gap-2 w-40">
          <label className="text-sm font-medium">Date</label>
          <Input type="date" />
        </div>
      </div>

      {/* Audit Reviewer + Date */}
      <div className="flex items-center gap-4">
        <div className="flex flex-col gap-2 flex-1">
          <label className="text-sm font-medium">Audit Reviewer</label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select Reviewer" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="rev1">Reviewer 1</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-col gap-2 w-40">
          <label className="text-sm font-medium">Date</label>
          <Input type="date" />
        </div>
      </div>

      {/* Save */}
      <Button className="bg-teal-600 w-full">Save</Button>
    </div>
  );
}
