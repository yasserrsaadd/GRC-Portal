"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAlert } from "@/context/alert-context";
import Requests from "@/lib/api";
import useToggleStore from "@/store/sharedStore";
import React, { useEffect, useState } from "react";
import { FiUpload } from "react-icons/fi";

import { Textarea } from "@/components/ui/textarea";


interface WPFormProps {
  onSubmit?: (form: any) => void;
}

type WPFormState = {
  title: string;
  description: string;
  evaluation_id?: string;
  owner_id?: string;
  reference: string;
  audit_lead_date: string;
  audit_reviewer_date: string;
  finding_id: string;
  audit_lead: string;
  audit_reviewer: string;
  note: string;
  sample1: string;
  sample2: string;
  sample3: string;
  sample_list: string;
  file: File | null;
  stage_folder: string;
};

export default function WPForm({ onSubmit }: WPFormProps) {
  const { addAlert } = useAlert();
  const { toggle } = useToggleStore();

  const [form, setForm] = useState<WPFormState>({
    title: "",
    description: "",
    evaluation_id: "",
    owner_id: "",
    reference: "",
    audit_lead_date: "",
    audit_reviewer_date: "",
    finding_id: "",
    audit_lead: "",
    audit_reviewer: "",
    note: "",
    sample1: "",
    sample2: "",
    sample3: "",
    sample_list: "",
    file: null,
    stage_folder: "",
  });
  const [loading, setLoading] = useState(false);

  const [findingsList, setFindingsList] = useState<any[]>([]);

  // Fetch findings on mount
  useEffect(() => {
    getFindings();
  }, []);

  // Handle input changes
  const handleChange = (field: keyof WPFormState, value: string | File | null) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setForm((prev) => ({
        ...prev,
        file: e.target.files![0],
      }));
    }
  };

  // Prepare and send data
  const handleSubmit = async () => {
    // Validate required fields
    if (!form.title ||!form.description) {
      addAlert({
        title: "Missing Required Fields",
        description: "Please fill in the Title, Reference, and Description fields.",
        type: "error",
      });
      return;
    }

    // Validate audit_lead_date and audit_reviewer_date (if provided, must be valid dates)
    if (form.audit_lead_date && isNaN(Date.parse(form.audit_lead_date))) {
      addAlert({
        title: "Invalid Date",
        description: "Please provide a valid Audit Lead Date.",
        type: "error",
      });
      return;
    }
    if (form.audit_reviewer_date && isNaN(Date.parse(form.audit_reviewer_date))) {
      addAlert({
        title: "Invalid Date",
        description: "Please provide a valid Audit Reviewer Date.",
        type: "error",
      });
      return;
    }

    // Validate audit_lead and audit_reviewer (if provided, must not be empty strings)
    if (form.audit_lead && form.audit_lead.trim() === "") {
      addAlert({
        title: "Invalid Audit Lead",
        description: "Audit Lead cannot be empty.",
        type: "error",
      });
      return;
    }
    if (form.audit_reviewer && form.audit_reviewer.trim() === "") {
      addAlert({
        title: "Invalid Audit Reviewer",
        description: "Audit Reviewer cannot be empty.",
        type: "error",
      });
      return;
    }

    setLoading(true);

    // Prepare form data for sending (e.g., FormData for file upload)
    const formData = new FormData();

    // Required fields
    formData.append("title", form.title);
    formData.append("description", form.description);
    formData.append("reference", form.reference);
    formData.append("note", form.note || "");
    formData.append("sample1", String(form.sample1 ?? 0));
    formData.append("description", form.note);
    formData.append("evaluation_id", form.evaluation_id ?? "");
    if(form.finding_id) formData.append("finding_id", form.finding_id);

    // Optional fields
    if (form.owner_id) formData.append("owner_id", form.owner_id);
    if (form.stage_folder) formData.append("stage_folder", form.stage_folder);
    if (form.reference) formData.append("reference", form.reference);

    if (form.audit_lead_date) {
      formData.append(
        "audit_lead_date",
        typeof form.audit_lead_date === "string"
          ? form.audit_lead_date
          : (form.audit_lead_date as any).toISOString?.() ?? ""
      );
    }
    if (form.audit_reviewer_date) {
      formData.append(
        "audit_reviewer_date",
        typeof form.audit_reviewer_date === "string"
          ? form.audit_reviewer_date
          : (form.audit_reviewer_date as any).toISOString?.() ?? ""
      );
    }

    if (form.audit_lead && form.audit_lead.trim() !== "") {
      formData.append("audit_lead", form.audit_lead);
    }
    if (form.audit_reviewer && form.audit_reviewer.trim() !== "") {
      formData.append("audit_reviewer", form.audit_reviewer);
    }
    if (form.note && form.note.trim() !== "") {
      formData.append("notes", form.note);
    }
    if (form.sample1 && String(form.sample1).trim() !== "") {
      formData.append("sample1", String(form.sample1));
    }
    if (form.sample2 && String(form.sample2).trim() !== "") {
      formData.append("sample2", String(form.sample2));
    }
    if (form.sample3 && String(form.sample3).trim() !== "") {
      formData.append("sample3", String(form.sample3));
    }
    if (form.sample_list && form.sample_list.trim() !== "") {
      formData.append("sample_list", form.sample_list);
    }
    if (form.file) {
      formData.append("file", form.file);
    }

    try {
      const res = await Requests.Audit.createWorkPaper(formData);
      if(res == null){
      addAlert({
        title: "Failed to create workpaper.",
        type: "error",
        duration: 4000,
      });
      return;
      }
      addAlert({
        title: "Workpaper created successfully!",
        type: "success",
        duration: 4000,
      });
      toggle(); // Close the form/modal
      // Optionally reset form here
    } catch (error) {
      addAlert({
        title: "Failed to create workpaper.",
        type: "error",
        duration: 4000,
      });
      console.error("Failed to create workpaper:", error);
    } finally {
      setLoading(false);
    }
  };

  async function getFindings() {
    try {
      const res = await Requests.Audit.getFinings();
      setFindingsList(res.findings || []);
    } catch (er) {
      addAlert({
        title: "An error occurred fetching findings. Please try again.",
        type: "error",
        duration: 4000,
      });
      console.log("🚀 ~ getFindings ~ er:", er);
    }
  }

  return (
    <div className="flex flex-col gap-4 py-2 rounded-lg">
      {/* Stage Folder */}
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium">Stage Folder</label>
        <Select
          value={form.stage_folder}
          onValueChange={(val) => handleChange("stage_folder", val)}
        >
          <SelectTrigger className="w-full bg-section border-strong">
            <SelectValue placeholder="B - Fieldwork" />
          </SelectTrigger>
          <SelectContent className="bg-page border-strong">
            <SelectItem value="A - Planning">A - Planning</SelectItem>
            <SelectItem value="B - Fieldwork">B - Fieldwork</SelectItem>
            <SelectItem value="C - Completion">C - Completion</SelectItem>
            <SelectItem value="D - Reporting">D - Reporting</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Finding */}
      <div>
        <label className="text-sm font-medium">Select Finding to Address</label>
        <Select
          value={form.finding_id}
          onValueChange={(val) => handleChange("finding_id", val)}
        >
          <SelectTrigger className="bg-section border-strong w-full">
            <SelectValue placeholder="Choose finding..." />
          </SelectTrigger>
          <SelectContent className="bg-page border-strong">
            {findingsList &&
              findingsList.map((finding: any) => (
                <SelectItem className="bg-page" key={finding.id} value={finding.id}>
                  {finding.title}
                </SelectItem>
              ))}
          </SelectContent>
        </Select>
      </div>

      {/* Reference */}
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium">Reference</label>
        <Input
          placeholder="e.g., B-12"
          value={form.reference}
          onChange={(e) => handleChange("reference", e.target.value)}
          className="border-strong bg-page"
        />
      </div>

      {/* Title */}
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium">Title</label>
        <Input
          placeholder="Enter Title"
          value={form.title}
          onChange={(e) => handleChange("title", e.target.value)}
          className="border-strong bg-page"
        />
      </div>

      {/* Note */}
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium">Note</label>
        <Textarea
          placeholder="Notes / Samples"
          value={form.note}
          onChange={(e) => handleChange("note", e.target.value)}
          className="border-strong bg-page"
        />
      </div>
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium">Description</label>
        <Textarea
          placeholder="Enter description"
          value={form.description}
          onChange={(e) => handleChange("description", e.target.value)}
          className="border-strong bg-page"
        />
      </div>

      {/* Upload File */}
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium">Upload File</label>
        <label className="flex flex-col items-center justify-center w-full border border-dashed border-strong bg-section rounded-md p-6 cursor-pointer hover:bg-gray-100">
          <FiUpload className="w-6 h-6 text-gray-500" />
          <span className="ml-2 text-sm text-gray-500">
            {form.file ? form.file?.name : "Upload File"}
          </span>
          <input
            type="file"
            className=""
            onChange={handleFileChange}
            accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
          />
        </label>
      </div>

      {/* Sampling Helper */}
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium">Sampling Helper</label>
        <div className="flex items-center gap-2">
          <Input
            placeholder="5"
            className="w-16 border-strong bg-page"
            value={form.sample1}
            onChange={(e) => handleChange("sample1", e.target.value)}
            type="number"
          />
          <Input
            placeholder="95"
            className="w-16 border-strong bg-page"
            value={form.sample2}
            onChange={(e) => handleChange("sample2", e.target.value)}
            type="number"
          />
          <Input
            placeholder="5"
            className="w-16 border-strong bg-page"
            value={form.sample3}
            onChange={(e) => handleChange("sample3", e.target.value)}
            type="number"
          />
          <Button
            size="sm"
            className="bg-teal-600"
            type="button"
            // You can implement calculation logic here
          >
            Calc Size
          </Button>
        </div>
        <p className="text-sm text-gray-500">Calculated size: 5</p>
        <Textarea
          placeholder="Paste or generate sample list here"
          value={form.sample_list}
          onChange={(e) => handleChange("sample_list", e.target.value)}
          className="border-strong bg-page"
        />
      </div>

      {/* Audit Lead + Date */}
      <div className="flex items-center gap-4">
        <div className="flex flex-col gap-2 flex-1">
          <label className="text-sm font-medium">Audit Lead</label>
          <Select
            value={form.audit_lead}
            onValueChange={(val) => handleChange("audit_lead", val)}
          >
            <SelectTrigger className="bg-section border-strong">
              <SelectValue placeholder="Select Lead" />
            </SelectTrigger>
            <SelectContent className="bg-page border-strong">
              <SelectItem value="lead1">Lead 1</SelectItem>
              <SelectItem value="lead2">Lead 2</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-col gap-2 w-40">
          <label className="text-sm font-medium">Date</label>
          <Input
            type="date"
            value={form.audit_lead_date}
            onChange={(e) => handleChange("audit_lead_date", e.target.value)}
            className="border-strong bg-page"
          />
        </div>
      </div>

      {/* Audit Reviewer + Date */}
      <div className="flex items-center gap-4">
        <div className="flex flex-col gap-2 flex-1">
          <label className="text-sm font-medium">Audit Reviewer</label>
          <Select
            value={form.audit_reviewer}
            onValueChange={(val) => handleChange("audit_reviewer", val)}
          >
            <SelectTrigger className="bg-section border-strong">
              <SelectValue placeholder="Select Reviewer" />
            </SelectTrigger>
            <SelectContent className="bg-page border-strong">
              <SelectItem value="rev1">Reviewer 1</SelectItem>
              <SelectItem value="rev2">Reviewer 2</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-col gap-2 w-40">
          <label className="text-sm font-medium">Date</label>
          <Input
            type="date"
            value={form.audit_reviewer_date}
            onChange={(e) => handleChange("audit_reviewer_date", e.target.value)}
            className="border-strong bg-page"
          />
        </div>
      </div>

      {/* Save */}
      <Button
        onClick={handleSubmit}
        className="bg-accent w-full"
        type="submit"
        disabled={loading}
      >
        {loading ? "Saving..." : "Save"}
      </Button>
    </div>
  );
}
