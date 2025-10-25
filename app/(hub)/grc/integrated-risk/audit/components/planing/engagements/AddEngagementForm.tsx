import { Calendar } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { AiFillCheckSquare, AiFillWarning, AiOutlineTeam } from "react-icons/ai";
import { BiSave } from "react-icons/bi";
import { CgFileDocument } from "react-icons/cg";
import { MdDateRange } from "react-icons/md";
import { PiTargetBold } from "react-icons/pi";

// shadcn/ui imports
import { Button } from "@/components/ui/button";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import Requests from "@/lib/api";
import { EngagementForm } from "@/lib/types/auditplanning.types";
import { cn } from "@/lib/utils";

interface AuditEngagementModalProps {
  planId?: string | number;
  refetchEngDataFn?: () => void;
}


const formatDate = (date: string) => {
  if (!date) return "";
  const d = new Date(date);
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  const year = d.getFullYear();
  return `${month}/${day}/${year}`;
};

export default function AddEngagementForm({
  planId,
  refetchEngDataFn,
}: AuditEngagementModalProps) {
  const [owners, setOwners] = useState([]);
  const [loading, setLoading] = useState(false);
  
  const [form, setForm] = useState<EngagementForm>({
    engagementName: "",
    engagementType: "",
    engagementObjective: "",
    engagementScope: "",
    teamLead: "",
    processOwner: "",
    teamMembers: [],
    additionalResources: [],
    estimatedHours: 0,
    teamSize: 0,
    riskCategory: "",
    priorityLevel: "",
    riskRationale: "",
    plannedQuarter: "",
    currentStatus: "",
    plannedStartDate: null,
    plannedEndDate: null,
    strategicAlignment: "",
    additionalNotes: "",
  });

  const [errors, setErrors] = useState({});

  const stats = [
    { label: "Total Hours", value: form.estimatedHours },
    { label: "Est. Cost", value: 0 },
    { label: "Evaluation (weeks)", value: 0 },
    { label: "Plan Capacity", value: "0.0%" },
  ];

  const validate = () => {
    const newErrors = {};
    // if (!form.engagementName) newErrors.engagementName = "Engagement Name is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    const notEmptyValues = {};
    // if (form.engagementName) notEmptyValues.name = form.engagementName;
    // if (form.engagementType) notEmptyValues.type = form.engagementType;
    // if (form.engagementObjective) notEmptyValues.objectives = form.engagementObjective;
    // if (form.engagementScope) notEmptyValues.scope = form.engagementScope;
    // if (form.teamLead) notEmptyValues.resources = [Number(form.teamLead)];
    // if (form.processOwner) notEmptyValues.owner_id = Number(form.processOwner);
    // if (form.teamMembers && form.teamMembers.length) notEmptyValues.member_ids = form.teamMembers.map(Number);
    // if (form.additionalResources && form.additionalResources.length) notEmptyValues.additional_member_ids = form.additionalResources.map(Number);
    // if (form.estimatedHours) notEmptyValues.estimated_effort_hours = form.estimatedHours;
    // if (form.teamSize) notEmptyValues.team_size = form.teamSize;
    // if (form.riskCategory) notEmptyValues.risk_category = form.riskCategory;
    // if (form.priorityLevel) notEmptyValues.priority = form.priorityLevel;
    // if (form.riskRationale) notEmptyValues.risk_rationale = form.riskRationale;
    // if (form.plannedQuarter) notEmptyValues.quarter = form.plannedQuarter;
    // if (form.currentStatus) notEmptyValues.status = form.currentStatus;
    // if (form.plannedStartDate) notEmptyValues.start_at = form.plannedStartDate;
    // if (form.plannedEndDate) notEmptyValues.end_at = form.plannedEndDate;
    // if (form.strategicAlignment) notEmptyValues.kris = form.strategicAlignment;
    // if (form.additionalNotes) notEmptyValues.notes = form.additionalNotes;

    const data = {
        ...form,plan_id: planId,
      }

    try {
      setLoading(true);
      await Requests.Audit.createEngagement(data);
      close();
    //   setForm({
    //     engagementName: "",
    //     engagementType: "",
    //     engagementObjective: "",
    //     engagementScope: "",
    //     teamLead: "",
    //     processOwner: "",
    //     teamMembers: [],
    //     additionalResources: [],
    //     estimatedHours: 0,
    //     teamSize: 0,
    //     riskCategory: "",
    //     priorityLevel: "",
    //     riskRationale: "",
    //     plannedQuarter: "",
    //     currentStatus: "",
    //     plannedStartDate: null,
    //     plannedEndDate: null,
    //     strategicAlignment: "",
    //     additionalNotes: "",
    //   });
    //   refetchEngDataFn();
    } catch (error) {
      console.error("Error:", error);
      
    } finally {
      setLoading(false);
    }
  };

  const getAllOwners = useCallback(async () => {
    try {
      const response = await Requests.Audit.generalGet("/suggestions/users");
      setOwners(response.data || []);
    } catch (error) {
      console.error("Error:", error);
    }
  }, []);

  useEffect(() => {
    getAllOwners();
  }, [getAllOwners]);

  return (
    <div className="my-5">
          <>Create New Audit Engagement</>

        <Separator className="my-4" />

        {/* Basic Information */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-[#07838F]">
            <CgFileDocument size={20} /> Basic Information
          </h3>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Engagement ID</Label>
              <Input placeholder="ENG-2025-04" disabled />
              <p className="text-xs text-muted-foreground mt-1">Auto-generated based on current year</p>
            </div>

            <div>
              <Label>Engagement Name *</Label>
              <Input
                placeholder="Engagement Name"
                value={form.engagementName}
                onChange={(e) => setForm({ ...form, engagementName: e.target.value })}
              />
              {/* {errors.engagementName && <p className="text-xs text-red-500 mt-1">{errors.engagementName}</p>} */}
            </div>

            <div>
              <Label>Engagement Type</Label>
              <Select value={form.engagementType} onValueChange={(val) => setForm({ ...form, engagementType: val })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select Engagement Type" />
                </SelectTrigger>
                <SelectContent>
                  {["Operational", "Financial", "Compliance"].map((type) => (
                    <SelectItem key={type} value={type}>{type}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="col-span-2">
              <Label>Engagement Objective</Label>
              <Textarea
                placeholder="e.g., Third-Party Due Diligence Assessment"
                value={form.engagementObjective}
                onChange={(e) => setForm({ ...form, engagementObjective: e.target.value })}
                rows={2}
              />
              <p className="text-xs text-muted-foreground mt-1">Clear, concise statement of what this engagement aims to achieve</p>
            </div>

            <div className="col-span-2">
              <Label>Engagement Scope</Label>
              <Textarea
                placeholder="Describe the scope, boundaries, and specific areas to be covered in this engagement..."
                value={form.engagementScope}
                onChange={(e) => setForm({ ...form, engagementScope: e.target.value })}
                rows={2}
              />
              <p className="text-xs text-muted-foreground mt-1">Define what will and will not be included in this audit engagement</p>
            </div>
          </div>
        </div>

        <Separator className="my-4" />

        {/* Team & Resource Allocation */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-[#07838F]">
            <AiOutlineTeam size={20} /> Team & Resource Allocation
          </h3>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Team Lead / Audit Manager</Label>
              <Select value={form.teamLead} onValueChange={(val) => setForm({ ...form, teamLead: val })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select Team Lead" />
                </SelectTrigger>
                <SelectContent>
                  {/* {ownersOptions.map((owner) => (
                    <SelectItem key={owner.value} value={owner.value}>{owner.label}</SelectItem>
                  ))} */}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Process Owner</Label>
              <Select value={form.processOwner} onValueChange={(val) => setForm({ ...form, processOwner: val })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select Process Owner" />
                </SelectTrigger>
                <SelectContent>
                  {/* {ownersOptions.map((owner) => (
                    <SelectItem key={owner.value} value={owner.value}>{owner.label}</SelectItem>
                  ))} */}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Team Members</Label>
              <Select
                value={form.teamMembers.join(",")}
                // onValueChange={(val) => setForm({ ...form, teamMembers: toggleArrayValue(form.teamMembers, val) })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select team members" />
                </SelectTrigger>
                <SelectContent>
                  {/* {ownersOptions.map((owner) => (
                    <SelectItem key={owner.value} value={owner.value}>{owner.label}</SelectItem>
                  ))} */}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Additional Resources</Label>
              <Select
                value={form.additionalResources.join(",")}
                // onValueChange={(val) => setForm({ ...form, additionalResources: toggleArrayValue(form.additionalResources, val) })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select additional resources" />
                </SelectTrigger>
                <SelectContent>
                  {/* {ownersOptions.map((owner) => (
                    <SelectItem key={owner.value} value={owner.value}>{owner.label}</SelectItem>
                  ))} */}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Estimated Hours</Label>
              <Input
                type="number"
                placeholder="e.g., 120"
                value={form.estimatedHours}
                onChange={(e) => setForm({ ...form, estimatedHours: Number(e.target.value) })}
                min={0}
              />
              <p className="text-xs text-muted-foreground mt-1">Total estimated audit hours for this engagement</p>
            </div>

            <div>
              <Label>Team Size</Label>
              <Input
                type="number"
                placeholder="e.g., 3"
                value={form.teamSize}
                onChange={(e) => setForm({ ...form, teamSize: Number(e.target.value) })}
                min={0}
              />
              <p className="text-xs text-muted-foreground mt-1">Number of team members assigned</p>
            </div>
          </div>

          {/* Resource Allocation Preview */}
          <div className="mt-6">
            <h4 className="font-semibold text-[#07838F] mb-3">Resource Allocation Preview</h4>
            <div className="grid grid-cols-4 gap-4">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="p-4 bg-gray-50 border-l-4 border-[#07838F] rounded flex flex-col items-center justify-center min-h-[90px]"
                >
                  <p className="text-2xl font-semibold text-[#07838F]">{stat.value}</p>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <Separator className="my-4" />

        {/* Priority & Risk Assessment */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-[#07838F]">
            <AiFillWarning size={20} /> Priority & Risk Assessment
          </h3>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Risk Category</Label>
              <Select value={form.riskCategory} onValueChange={(val) => setForm({ ...form, riskCategory: val })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select Risk Category" />
                </SelectTrigger>
                <SelectContent>
                  {["Operational", "Compliance", "Strategic"].map((cat) => (
                    <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Priority Level</Label>
              <div className="flex gap-2 mt-2">
                {[
                  { label: "Critical", color: "bg-red-500 hover:bg-red-600" },
                  { label: "High", color: "bg-blue-500 hover:bg-blue-600" },
                  { label: "Medium", color: "bg-yellow-500 hover:bg-yellow-600" },
                  { label: "Low", color: "bg-green-500 hover:bg-green-600" },
                ].map(({ label, color }) => (
                  <Button
                    key={label}
                    size="sm"
                    variant={form.priorityLevel === label ? "default" : "outline"}
                    className={form.priorityLevel === label ? color : ""}
                    onClick={() => setForm({ ...form, priorityLevel: label })}
                  >
                    {label}
                  </Button>
                ))}
              </div>
              <p className="text-xs text-muted-foreground mt-2">Based on risk assessment and business impact</p>
            </div>

            <div className="col-span-2">
              <Label>Risk Rationale</Label>
              <Textarea
                placeholder="Explain why this engagement..."
                value={form.riskRationale}
                onChange={(e) => setForm({ ...form, riskRationale: e.target.value })}
                rows={2}
              />
              <p className="text-xs text-muted-foreground mt-1">Justification for priority level and risk assessment</p>
            </div>
          </div>
        </div>

        <Separator className="my-4" />

        {/* Timeline & Status */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-[#07838F]">
            <MdDateRange size={20} /> Timeline & Status
          </h3>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Planned Quarter</Label>
              <Select value={form.plannedQuarter} onValueChange={(val) => setForm({ ...form, plannedQuarter: val })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select Planned Quarter" />
                </SelectTrigger>
                <SelectContent>
                  {["Q1", "Q2", "Q3", "Q4"].map((q) => (
                    <SelectItem key={q} value={q}>{q}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Current Status</Label>
              <div className="flex gap-2 mt-2">
                {["Planned", "Approved", "In Progress", "On Hold"].map((status) => (
                  <Button
                    key={status}
                    size="sm"
                    variant={form.currentStatus === status ? "default" : "outline"}
                    className={form.currentStatus === status ? "bg-[#07838F] hover:bg-[#065f68]" : ""}
                    onClick={() => setForm({ ...form, currentStatus: status })}
                  >
                    {status}
                  </Button>
                ))}
              </div>
            </div>

            <div>
              <Label>Planned Start Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className={cn("w-full justify-start text-left font-normal", !form.plannedStartDate && "text-muted-foreground")}>
                    <Calendar className="mr-2 h-4 w-4" />
                    {/* {form.plannedStartDate ? format(form.plannedStartDate, "MM/dd/yyyy") : "Pick start date"} */}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <CalendarComponent
                    mode="single"
                    // selected={form.plannedStartDate}
                    // onSelect={(date) => setForm({ ...form, plannedStartDate: date })}
                  />
                </PopoverContent>
              </Popover>
              <p className="text-xs text-muted-foreground mt-1">Expected commencement date</p>
            </div>

            <div>
              <Label>Planned End Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className={cn("w-full justify-start text-left font-normal", !form.plannedEndDate && "text-muted-foreground")}>
                    <Calendar className="mr-2 h-4 w-4" />
                    {/* {form.plannedEndDate ? format(form.plannedEndDate, "MM/dd/yyyy") : "Pick end date"} */}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <CalendarComponent
                    // mode="single"
                    // selected={form.plannedEndDate}
                    // onSelect={(date) => setForm({ ...form, plannedEndDate: date })}
                  />
                </PopoverContent>
              </Popover>
              <p className="text-xs text-muted-foreground mt-1">Expected completion date</p>
            </div>
          </div>
        </div>

        <Separator className="my-4" />

        {/* Strategic Alignment */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-[#07838F]">
            <PiTargetBold size={20} /> Strategic Alignment
          </h3>

          <div className="space-y-4">
            <div>
              <Label>Strategic Alignment / KRI</Label>
              <Input
                placeholder="Link to strategic objectives, KRIs, or board priorities.."
                value={form.strategicAlignment}
                onChange={(e) => setForm({ ...form, strategicAlignment: e.target.value })}
              />
              <p className="text-xs text-muted-foreground mt-1">How this engagement supports organizational strategy and key risk indicators</p>
            </div>

            <div>
              <Label>Additional Notes</Label>
              <Textarea
                placeholder="Any additional information, special requirements, dependencies, or constraints for this engagement..."
                value={form.additionalNotes}
                onChange={(e) => setForm({ ...form, additionalNotes: e.target.value })}
                rows={2}
              />
              <p className="text-xs text-muted-foreground mt-1">Optional: Special considerations, dependencies, or implementation notes</p>
            </div>
          </div>
        </div>

        <Separator className="my-4" />

        {/* Actions */}
        <div className="flex justify-between items-center pt-4">
          <div className="flex gap-2">
            <Button variant="outline" className="bg-green-500 hover:bg-green-600 text-white" disabled={loading}>
              <BiSave className="mr-2" size={20} />
              Save Draft
            </Button>
            <Button className="bg-[#07838F] hover:bg-[#065f68]" onClick={handleSubmit} disabled={loading}>
              {loading ? "Creating..." : (
                <>
                  <AiFillCheckSquare className="mr-2" size={20} />
                  Create Engagement
                </>
              )}
            </Button>
          </div>
        </div>

    </div>
  );
}