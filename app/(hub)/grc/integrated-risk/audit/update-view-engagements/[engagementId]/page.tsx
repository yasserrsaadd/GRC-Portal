'use client'
import { useCallback, useEffect, useState } from "react";
import { AiFillCheckSquare, AiFillWarning, AiOutlineTeam } from "react-icons/ai";
import { CgFileDocument } from "react-icons/cg";
import { MdDateRange } from "react-icons/md";
import { PiTargetBold } from "react-icons/pi";

// shadcn/ui imports
import GlobalSelect from "@/components/globalSelect/GlobalSelect";
import { MultiSelect } from "@/components/Multiselect";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import { useAlert } from "@/context/alert-context";
import Requests from "@/lib/api";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import PeriodSelector from "../../components/planing/engagements/PeriodSelector";


// Constants for demo
const DUMMY_ID = "ENG-2025-04";

type Owner = {
  id: string;
  name: string;
};


const UpdateViewEngagement = () => {
  const { addAlert } = useAlert();

  const params = useParams();
  const searchParams = useSearchParams();

  const engagementId = params.engagementId as string; // From URL path
  const type = searchParams.get("type"); // From query string


  const [owners, setOwners] = useState<Owner[]>([]);
  const [loading, setLoading] = useState(false);

  const [period, setPeriod] = useState({ start: "", end: "" });
  console.log("🚀 ~ UpdateViewEngagement ~ period:", period)

  // INSERT_YOUR_CODE
  const [member_ids, setMemberIds] = useState<string[]>([]);
  console.log("🚀 ~ UpdateViewEngagement ~ member_ids:", member_ids)
  // const [additional_member_ids, setAdditionalMemberIds] = useState<string[]>([]);
  const [owner_ids, setOwnerIds] = useState<string[]>([]);


  // Updated form state to use correct API prop names for mapping
  const [form, setForm] = useState<any>({
    name: "",
    scope: "",
    objectives: "",
    kris: "",
    notes: "",
    risk_category: "",
    risk_rationale: "",
    resources: [],
    annual_hours_per_resource: 0,
    estimated_effort_hours: 0,
    actual_effort_hours: 0,
    priority: "",
    quarter: "",
    status: "",
    start_at: "",
    end_at: "",
    auditor: "",
    member_ids: [],
    additional_member_ids: [],
    owner_ids: [],
    period: `${period.start} - ${period.end}`,
  });
  console.log("🚀 ~ UpdateViewEngagement ~ form:", form)

  const handleOwnersChange = (selectedOwners: string[]) => {
    setOwnerIds(selectedOwners);
    const ids = owners.map((owner) => {
      if (selectedOwners.includes(owner.id)) {
        return owner.id;
      }
      return null;
    }).filter((id) => id !== null) as string[];
    console.log("🚀 ~ handleOwnersChange ~ ids:", ids)
    setForm({ ...form, owner_ids: ids });
  }

  // INSERT_YOUR_CODE
  const handleMembersChange = (selectedMembers: string[]) => {
    setMemberIds(selectedMembers);
    const ids = owners.map((owner) => {
      if (selectedMembers.includes(owner.id)) {
        return owner.id;
      }
      return null;
    }).filter((id) => id !== null) as string[];
    console.log("🚀 ~ handleMembersChange ~ ids:", ids);
    setForm({ ...form, member_ids: ids });
  }


  const getEngagementWithId = useCallback(async () => {
    try {
      const response = await Requests.Audit.generalGet(`/engagements/${engagementId}`);
      if (response?.engagement) {
        

        if(response.engagement.owners.length > 0){
          const mem = response.engagement.members.map((num:Owner)=> num.name);
          const memberids = response.engagement.members.map((num:Owner)=> num.id);
          console.log("🚀 ~ UpdateViewEngagement ~ memberids:", memberids)
          setForm({ ...form, member_ids: memberids }); 
          setMemberIds(mem);
        }

        
        if(response.engagement.members.length > 0){
          const owners = response.engagement.owners.map((num:Owner)=> num.name);
          const ownerids = response.engagement.owners.map((num:Owner)=> num.id);
          setForm({ ...form, owner_ids: ownerids });
          setOwnerIds(owners);
        }
        
        
        const startPeriod = response.engagement.period.split(' - ')[0].trim();
        const endPeriod = response.engagement.period.split(' - ')[1].trim();
        setPeriod({ start: startPeriod, end: endPeriod });

        
        const {created_at, updated_at,owners,members, ...rest} = response.engagement;
        setForm({
          ...form,
          ...rest,
          status: response.engagement.status.value || "",
          member_ids: response.engagement.members.map((member: Owner) => member.id),
          owner_ids: response.engagement.owners.map((owner: Owner) => owner.id),
        });


      }

    } catch (error) {
      console.error("Error:", error);
    }
  }, []);






  const stats = [
    { label: "Total Hours", value: form.estimated_effort_hours || 0 },
    { label: "Est. Cost", value: 0 },
    { label: "Evaluation (weeks)", value: 0 },
    { label: "Plan Capacity", value: "0.0%" },
  ];

  const validate = () => {
    // Validate required fields for API per the errors in the screenshot:
    if (!form.risk_category || form.risk_category.trim() === "") {
      addAlert({
        title: "Risk category is required.",
        type: "error",
        duration: 4000,
      });
      return false;
    }

    if (!form.priority || form.priority.trim() === "") {
      addAlert({
        title: "Priority is required.",
        type: "error",
        duration: 4000,
      });
      return false;
    }

    if (!form.quarter || form.quarter.trim() === "") {
      addAlert({
        title: "Planned quarter is required.",
        type: "error",
        duration: 4000,
      });
      return false;
    }

    if (!form.status || form.status.trim() === "") {
      addAlert({
        title: "Status is required.",
        type: "error",
        duration: 4000,
      });
      return false;
    }

    // Dates must be present and valid (non-empty, not just whitespace)
    if (!form.start_at || form.start_at.trim() === "") {
      addAlert({
        title: "Start date is required.",
        type: "error",
        duration: 4000,
      });
      return false;
    }
    if (!form.end_at || form.end_at.trim() === "") {
      addAlert({
        title: "End date is required.",
        type: "error",
        duration: 4000,
      });
      return false;
    }

    return true;
  };

  // Map form values into correct API shape
  const handleSubmit = async () => {
    // if (!validate()) return;

    // Build payload matching the required prop names
    // Only send keys that are strictly empty, null, or undefined (i.e., skip if string/array/object is NOT "" AND NOT null AND NOT undefined)
    const rawData: any = {
      name: form.name || 'name', // fallback to dummy for demo
      scope: form.scope,
      objectives: form.objectives,
      kris: form.kris,
      notes: form.notes,
      risk_category: form.risk_category,
      risk_rationale: form.risk_rationale,
      resources: form.resources.length ? form.resources.map(Number) : [],
      annual_hours_per_resource: Number(form.annual_hours_per_resource),
      estimated_effort_hours:  Number(form.estimated_effort_hours),
      actual_effort_hours: Number(form.actual_effort_hours),
      priority: form.priority,
      status: form.status,
      start_at: form.start_at,
      end_at: form.end_at,
      auditor_id: Number(form.auditor.id),
      owner_ids: form.owner_ids,
      member_ids:form.member_ids,
      // additional_member_ids: form.additional_member_ids.map(Number),
    };

    const data: any = {};
    Object.keys(rawData).forEach((key) => {
      const value = rawData[key];

      // Only send if value is NOT empty (has a meaningful value)
      if (
        value !== null &&
        value !== undefined &&
        !(typeof value === "string" && value === "") &&
        !(Array.isArray(value) && value.length === 0)
      ) {
        data[key] = value;
      }
    });
    try {
      setLoading(true);
      const res = await Requests.Audit.updateEngagement(rawData, engagementId);
      console.log("🚀 ~ handleSubmit ~ res:", res)
      if (res != null) {
        addAlert({
          title: "Engagement updated successfully.",
          type: "success",
          duration: 5000,
        });
        getEngagementWithId();
        // INSERT_YOUR_CODE
        // setTimeout(() => {
        //   if (typeof window !== "undefined") {
        //     window.history.back();
        //   }
        // }, 2000);
      } else {
        addAlert({
          title: "Failed to update engagement. client error.",
          type: "error",
          duration: 5000,
        });
      }
      // close(); // Optional: Uncomment if you use a modal/dialog
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const getAllOwners = useCallback(async () => {
    try {
      const response = await Requests.Audit.generalGet("/suggestions/users");
      setOwners(response || []);
    } catch (error) {
      console.error("Error:", error);
    }
  }, []);

  useEffect(() => {
    getAllOwners();
    getEngagementWithId();
  }, [getAllOwners, getEngagementWithId]);

  return (
    <div className="my-5 p-4 border-2 border-border-muted rounded-xl">

      {/* Basic Information */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 ">
          <CgFileDocument size={20} /> Basic Information
        </h3>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-3">
            <Label>Engagement ID</Label>
            <Input
              placeholder={DUMMY_ID}
              value={DUMMY_ID}
              className="bg-muted"
              disabled
            />
            <p className="text-xs text-muted-foreground mt-1">Auto-generated based on current year</p>
          </div>

          <div className="space-y-3">
            <Label>Engagement Name *</Label>
            <Input
              placeholder="Engagement Name"
              value={form.name == null ? '' : form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className={type !== "edit" ? "bg-muted" : ""}
              disabled={type !== "edit"}
            />
          </div>
          {/* Omitted Engagement Type because not in API fields. Add if your backend expects it. */}
          <div className="col-span-2 space-y-3">
            <Label>Engagement Objective</Label>
            <Textarea
              placeholder="e.g., Third-Party Due Diligence Assessment"
              value={form.objectives == null ? '' : form.objectives}
              onChange={(e) => setForm({ ...form, objectives: e.target.value })}
              className={type !== "edit" ? "bg-muted" : ""}
              disabled={type !== "edit"}
            />
            <p className="text-xs text-muted-foreground mt-1">Clear, concise statement of what this engagement aims to achieve</p>
          </div>

          <div className="col-span-2 space-y-3">
            <Label>Engagement Scope</Label>
            <Textarea
              placeholder="Describe the scope, boundaries, and specific areas to be covered in this engagement..."
              value={form.scope == null ? '' : form.scope}
              onChange={(e) => setForm({ ...form, scope: e.target.value })}
              rows={2}
              className={type !== "edit" ? "bg-muted" : ""}
              disabled={type !== "edit"}
            />
            <p className="text-xs text-muted-foreground mt-1">Define what will and will not be included in this audit engagement</p>
          </div>
        </div>
      </div>

      <Separator className="my-4" />
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 ">
          <AiOutlineTeam size={20} /> Team & Resource Allocation
        </h3>

        <div className="grid grid-cols-3 gap-4">

          <GlobalSelect
            label="Team Lead / Auditor"
            placeholder="Select Team Lead"
            items={owners.map(o => ({ itemName: o.name, value: o.id }))}
            value={form?.auditor?.id || ''}
            onChange={(val) => setForm({ ...form, auditor: {id: val} })}
            disabled={type !== "edit"}
          />

          <div className="space-y-2 mt-2">
            <Label> Select Owners</Label>
            <MultiSelect
            disabled={type !== "edit"}

              data={owners ? owners.map(o => ({ label: o.name, value: o.id })) : []}
              value={owner_ids ? owner_ids : []}
              onChange={(val) => handleOwnersChange(val)} // Single select behavior
            />
          </div>

          <div className="space-y-2 mt-2">
            <Label>Select Team Members</Label>
            <MultiSelect
            disabled={type !== "edit"}
              data={owners.map(o => ({ label: o.name, value: o.id }))}
              value={member_ids ? member_ids : []}
              onChange={(vals) => handleMembersChange(vals)}
              placeholder="Select team members"
            />
          </div>

          {/* Add missing space below */}
          {/* <div className="space-y-2 mt-2">
            <Label>Select Additional Resources</Label>
            <MultiSelect
              data={owners.map(o => ({ label: o.name, value: o.id }))}
              value={form.additional_member_ids ? form.additional_member_ids : []}
              onChange={(vals) => setForm({ ...form, additional_member_ids: vals })}
              placeholder="Select additional resources"
            />
          </div> */}

          {/* Added the missing spacing here */}
          <div className="space-y-3 mt-2">
            <Label>Annual Hours per Resource</Label>
            <Input
              type="number"
              placeholder="e.g., 35"
              value={form.annual_hours_per_resource || 0}
              onChange={(e) => setForm({ ...form, annual_hours_per_resource: e.target.value })}
              min={0}
            disabled={type !== "edit"}
            />
            <p className="text-xs text-muted-foreground mt-1">Annual expected hours for each assigned auditor</p>
          </div>

          <div className="space-y-3 mt-2">
            <Label>Estimated Effort Hours</Label>
            <Input
              type="number"
              placeholder="e.g., 120"
              value={form.estimated_effort_hours || ""}
              onChange={(e) => setForm({ ...form, estimated_effort_hours: e.target.value })}
              min={0}
            disabled={type !== "edit"}
            />
            <p className="text-xs text-muted-foreground mt-1">Total estimated audit hours for this engagement</p>
          </div>

          <div className="space-y-3 mt-2">
            <Label>Actual Effort Hours</Label>
            <Input
              type="number"
              placeholder="e.g., 120"
              value={form.actual_effort_hours || ""}
              onChange={(e) => setForm({ ...form, actual_effort_hours: e.target.value })}
              min={0}
            disabled={type !== "edit"}
            />
            <p className="text-xs text-muted-foreground mt-1">Actual audit hours spent (if available)</p>
          </div>
        </div>

        {/* Resource Allocation Preview */}
        <div className="mt-6">
          <h4 className="font-semibold  mb-3">Resource Allocation Preview</h4>
          <div className="grid grid-cols-4 gap-4">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="p-4 bg-bg-3 border-l-4 border-primary rounded flex flex-col items-center justify-center min-h-[90px]"
              >
                <p className="text-2xl font-semibold text-primary">{stat.value}</p>
                <p className="text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Separator className="my-4" />
      {/* Team & Resource Allocation */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 ">
          <MdDateRange size={20} /> Timeline & Status
        </h3>

        <PeriodSelector period={period} setPeriod={(val: any) => setPeriod({ ...period, start: val.start, end: val.end })} />
      </div>

      <Separator className="my-4" />

      {/* Priority & Risk Assessment */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 ">
          <AiFillWarning size={20} /> Priority & Risk Assessment
        </h3>

        <div className="grid grid-cols-2 gap-4">
          <GlobalSelect
            label="Risk Category"
            placeholder="Select Risk Category"
            items={[
              { itemName: "Operational", value: "Operational" },
              { itemName: "Compliance", value: "Compliance" },
              { itemName: "Strategic", value: "Strategic" },
            ]}
            value={form.risk_category || ''}
            onChange={(val) => setForm({ ...form, risk_category: val })}
            disabled={type !== "edit"}
          />

          <div>
            <Label>Priority</Label>
            <div className="flex gap-2 mt-2">
              {[
                { label: "Critical", color: "bg-danger hover:bg-danger-muted" },
                { label: "High", color: "bg-info hover:bg-info-muted" },
                { label: "Medium", color: "bg-warning hover:bg-warning-muted" },
                { label: "Low", color: "bg-success hover:bg-success-muted" },
              ].map(({ label, color }) => (
                <Button
                  key={label}
                  size="sm"
                  variant={form.priority === label ? "default" : "outline"}
                  className={form.priority === label ? color : "" + (type !== "edit" ? " bg-muted cursor-not-allowed" : "")}
                  onClick={type !== "edit" ? undefined : () => setForm({ ...form, priority: label })}
                  disabled={type !== "edit"}
                >
                  {label}
                </Button>
              ))}
            </div>
            <p className="text-xs text-muted-foreground mt-2">Based on risk assessment and business impact</p>
          </div>

          <div className="col-span-2 space-y-3">
            <Label>Risk Rationale</Label>
            <Textarea
              placeholder="Explain why this engagement..."
              value={form.risk_rationale == null ? '' : form.risk_rationale}
              onChange={(e) => setForm({ ...form, risk_rationale: e.target.value })}
              rows={2}
              className={type !== "edit" ? "bg-muted" : ""}
              disabled={type !== "edit"}
            />
            <p className="text-xs text-muted-foreground mt-1">Justification for priority level and risk assessment</p>
          </div>
        </div>
      </div>

      <Separator className="my-4" />

      {/* Timeline & Status */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 ">
          <MdDateRange size={20} /> Timeline & Status
        </h3>

        <div className="grid grid-cols-2 gap-4">
          <GlobalSelect
            label="Planned Quarter"
            placeholder="Select Planned Quarter"
            items={[
              { itemName: 'Q1', value: 'Q1' },
              { itemName: 'Q2', value: 'Q2' },
              { itemName: 'Q3', value: 'Q3' },
              { itemName: 'Q4', value: 'Q4' }
            ]}
            value={form.quarter == null ? '' : form.quarter}
            onChange={(val) => setForm({ ...form, quarter: val })}
            disabled={type !== "edit"}
          />

          <div className="space-y-3 mt-2">
            <Label>Status</Label>
            <div className="flex gap-2 mt-2">
              {["Planned", "Approved", "In Progress", "On Hold"].map((status) => (
                <Button
                  key={status}
                  size="sm"
                  variant={form.status === status ? "default" : "outline"}
                  className={
                    (form.status === status ? "bg-primary border-2 hover:bg-primary-hover" : "") +
                    (type !== "edit" ? " bg-muted text-primary cursor-not-allowed" : "")
                  }
                  onClick={type !== "edit" ? undefined : () => setForm({ ...form, status: status })}
                  disabled={type !== "edit"}
                >
                  {status}
                </Button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <Label>Start Date</Label>
            <Input
              type="datetime-local"
              value={form.start_at == null ? "" : form.start_at}
              onChange={(e) => setForm({ ...form, start_at: e.target.value })}
              className={"w-full" + (type !== "edit" ? " bg-muted" : "")}
              disabled={type !== "edit"}
            />
            <p className="text-xs text-muted-foreground mt-1">Expected commencement date</p>
          </div>

          <div className="space-y-3">
            <Label>End Date</Label>
            <Input
              type="datetime-local"
              value={form.end_at == null ? "" : form.end_at}
              onChange={(e) => setForm({ ...form, end_at: e.target.value })}
              className={"w-full" + (type !== "edit" ? " bg-muted" : "")}
              disabled={type !== "edit"}
            />
            <p className="text-xs text-muted-foreground mt-1">Expected completion date</p>
          </div>
        </div>
      </div>

      <Separator className="my-4" />

      {/* Strategic Alignment */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 ">
          <PiTargetBold size={20} /> Strategic Alignment
        </h3>

        <div className="space-y-4">
          <div className="space-y-3">
            <Label>Strategic Alignment / KRI</Label>
            <Input
              placeholder="Link to strategic objectives, KRIs, or board priorities.."
              value={form.kris == null ? '' : form.kris}
              onChange={(e) => setForm({ ...form, kris: e.target.value })}
              className={type !== "edit" ? "bg-muted" : ""}
              disabled={type !== "edit"}
            />
            <p className="text-xs text-muted-foreground mt-1">How this engagement supports organizational strategy and key risk indicators</p>
          </div>

          <div className="space-y-3">
            <Label>Additional Notes</Label>
            <Textarea
              placeholder="Any additional information, special requirements, dependencies, or constraints for this engagement..."
              value={form.notes == null ? '' : form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              rows={2}
              className={type !== "edit" ? "bg-muted" : ""}
              disabled={type !== "edit"}
            />
            <p className="text-xs text-muted-foreground mt-1">Optional: Special considerations, dependencies, or implementation notes</p>
          </div>
        </div>
      </div>

      <Separator className="my-4" />

      {/* Actions */}
      <div className="flex justify-end items-center pt-4">
        <div className="flex gap-2">
          <Link className="bg-bg-4 rounded-lg border border-muted p-1 px-2" href={'/grc/integrated-risk/audit'}
          >
            Back
          </Link>
          <Button
            className="bg-primary hover:bg-primary/90"
            onClick={handleSubmit}
            disabled={loading || type !== "edit"}
          >
            {loading ? <Spinner /> : (
              <>
                <AiFillCheckSquare className="mr-2" size={20} />
                Edit Engagement
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}

export default UpdateViewEngagement