import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import { AIIcon, InitiativeDetailsIcon, KeyMilestonesIcon, OwnershipTasksIcon, TimelineBudgetIcon } from '@/public/assets/icons';
import { format } from 'date-fns';
import Cookies from 'js-cookie';
import { Trash2 } from 'lucide-react';
import { useState } from 'react';
import { HiOutlineCalendarDateRange } from 'react-icons/hi2';
import { IoIosCloseCircleOutline } from 'react-icons/io';

export default function AddInitiativePopUp({ opened, close }) {
  const [milestones, setMilestones] = useState(['']);
  const [InputDatatAI, setInputData] = useState({});
  const [loadingInputAI, setLoading] = useState({});
  const [startDate, setStartDate] = useState();
  const [dueDate, setDueDate] = useState();

  const addMilestone = () => {
    setMilestones((prev) => [...prev, '']);
  };

  const handleChange = (index, value) => {
    const updated = [...milestones];
    updated[index] = value;
    setMilestones(updated);
  };

  const removeMilestone = (index) => {
    setMilestones((prev) => prev?.filter((_, i) => i !== index));
  };
  const GeneratewithAI = async (required_output, output, output_type, annual_revenue_total, annual, Body) => {
    const token = Cookies.get("level_user_token");
    if (!token) {
      throw new Error("Token not found");
    }
    const body = {
      "processor": "strategy_management_single",
      "resources": {
        "org_info": {
          "company_name": "test comp",
          "annual_revenue_total": annual_revenue_total || 1000000
        },
        "recent_data": [
          {
            "company_asset": "batata"
          },
          {
            "company_asset": "moz"
          }
        ],
        "current_data": {
          "company_asset": "bateee5",
          "annual": annual || 20000
        },
        "required_output": required_output,
        "output": output, // text || number
        "output_type": output_type // optional (refine | lengthen | shorten)
      }
    }
    try {
      setLoading((prev) => ({ ...prev, [required_output]: true }))
      const response = await fetch(
        "https://gen-ai0-staging.azurewebsites.net/process_request",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(Body || body),
        }
      );


      const data = await response.json();
      data?.ai_response?.milestones
        ? setMilestones(data)
        : setInputData((prev) => ({ ...prev, [required_output]: data }));


      console.log(data);

    } catch (error) {
      setLoading((prev) => ({ ...prev, [required_output]: false }))
      console.error("[handleEnhanceAnswer] Error fetching AI response:", error);
    } finally {
      setLoading((prev) => ({ ...prev, [required_output]: false }))
    }

  }
  const DescriptionTextAreaWithAI = ({
    label,
    placeholder,
    required_output,
    output,
    useRandomOption = true,
    revenue_total,
    annual_total,
  }) => {
    const options = ["refine", "lengthen", "shorten"];
    const randomOption = options[Math.floor(Math.random() * options.length)];
    const annual_revenue_total = Math.floor(Math.random() * 8999) + 1001;
    const annual = Math.floor(Math.random() * (5000 - 1001 + 1)) + 1001;

    return (
      <div className="relative space-y-2">
        <Label className="font-semibold">{label}</Label>
        <Textarea
          rows={4}
          className="pr-10"
          placeholder={placeholder || "Enter text or N/A if not applicable to you ..."}
          defaultValue={InputDatatAI[required_output]?.ai_response?.result}
          disabled={loadingInputAI[required_output]}
        />
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() =>
            GeneratewithAI(required_output, output && output, useRandomOption && randomOption, revenue_total && annual_revenue_total, annual_total && annual)
          }
          disabled={loadingInputAI[required_output]}
          className="absolute right-2 top-9 h-8 w-8"
        >
          {loadingInputAI[required_output] ? (
            <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          ) : (
            <AIIcon className="cursor-pointer" />
          )}
        </Button>
      </div>
    );
  };

  return (
    <Dialog open={opened} onOpenChange={close}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className='flex justify-between items-center'>
            <DialogTitle className='font-bold text-xl font-inter'>New Strategic Initiative</DialogTitle>
            <Button variant='ghost' size='icon' onClick={close} className='h-auto w-auto p-0'>
              <IoIosCloseCircleOutline size={22} />
            </Button>
          </div>
        </DialogHeader>
        <div className='mt-6 grid gap-5'>
          <h1 className='flex items-center text-primary font-bold text-lg'><span className='mt-1'><InitiativeDetailsIcon /></span> Initiative Details</h1>
          <div className="space-y-2">
            <Label>Initiative Name <span className="text-red-500">*</span></Label>
            <Input
              placeholder="e.g. Digital Transformation Initiative"
            />
          </div>
          <div className="space-y-2">
            <Label>Strategic Objective <span className="text-red-500">*</span></Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select Objective" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="objective1">Objective1</SelectItem>
                <SelectItem value="objective2">Objective2</SelectItem>
                <SelectItem value="objective3">Objective3</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Status <span className="text-red-500">*</span></Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Planning" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="planning">Planning</SelectItem>
                <SelectItem value="status2">Status2</SelectItem>
                <SelectItem value="status3">Status3</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Priority <span className="text-red-500">*</span></Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Medium" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="priority1">Priority1</SelectItem>
                <SelectItem value="priority2">Priority2</SelectItem>
                <SelectItem value="priority3">Priority3</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Department <span className="text-red-500">*</span></Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select Department" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="dept1">Select Department1</SelectItem>
                <SelectItem value="dept2">Select Department2</SelectItem>
                <SelectItem value="dept3">Select Department3</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <DescriptionTextAreaWithAI
            label="Description"
            placeholder="Write your idea here..."
            required_output="description"
            output="text"
            useRandomOption={true}
          />

        </div>
        <div className='mt-10 grid gap-5'>
          <h1 className='flex items-center text-primary font-bold text-lg'><span className='mt-1 mr-1'><TimelineBudgetIcon /></span> Timeline & Budget</h1>
          <div className="space-y-2">
            <Label>Start Date</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full justify-start text-left font-normal",
                    !startDate && "text-muted-foreground"
                  )}
                >
                  <HiOutlineCalendarDateRange className="mr-2 h-4 w-4" />
                  {startDate ? format(startDate, "dd/MM/yyyy") : "dd/MM/YYYY"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={startDate}
                  onSelect={setStartDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>
          <div className="space-y-2">
            <Label>Due Date</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full justify-start text-left font-normal",
                    !dueDate && "text-muted-foreground"
                  )}
                >
                  <HiOutlineCalendarDateRange className="mr-2 h-4 w-4" />
                  {dueDate ? format(dueDate, "dd/MM/yyyy") : "dd/MM/YYYY"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={dueDate}
                  onSelect={setDueDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>
          <DescriptionTextAreaWithAI
            label="Budget (€)"
            placeholder="Write your number here..."
            required_output="Budget (€)"
            output="number"
            useRandomOption={false}
            annual_total={true}
            revenue_total={true}
          />

          <div className='p-4 border rounded-lg space-y-2'>
            <Label>Progress (%)</Label>
            <Progress value={50} className="h-3" />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>0%</span>
              <span>50%</span>
              <span>100%</span>
            </div>
          </div>
        </div>
        <div className='mt-10 grid gap-5'>
          <h1 className='flex items-center text-primary font-bold text-lg'><span className='mt-1 mr-1'><OwnershipTasksIcon /></span> Ownership & Tasks</h1>
          <div className="space-y-2">
            <Label>Initiative Owner</Label>
            <Input placeholder="Owner Name" />
          </div>
          <div className='grid lg:grid-cols-3 gap-3'>
            <div className="space-y-2">
              <Label>Total Tasks</Label>
              <Input type="number" placeholder="0" />
            </div>
            <div className="space-y-2">
              <Label>Completed</Label>
              <Input type="number" placeholder="0" />
            </div>
            <div className="space-y-2">
              <Label>Overdue</Label>
              <Input type="number" placeholder="0" />
            </div>
          </div>
        </div>
        <div className='mt-10 grid gap-5'>
          <div className='flex  items-center justify-between '>
            <h1 className='flex items-center text-primary font-bold text-lg'><span className='mt-1 me-1'><KeyMilestonesIcon /></span> Key Milestones</h1>
            <Button
              className="bg-gradient-to-r from-[#2C5A8C] via-[#1C889C] to-[#13B1A8] text-white"
              disabled={loadingInputAI['Milestones']}
              onClick={() => GeneratewithAI('Milestones', 'text', '', '', '', {
                "processor": "strategy_management_milestones",
                "resources": {
                  "org_info": {
                    "company_name": "test comp",
                    "annual_revenue_total": 1000000
                  },
                  "recent_data": [
                    {
                      "company_asset": "batata"
                    },
                    {
                      "company_asset": "moz"
                    }
                  ]
                }
              })}>
              <AIIcon className="cursor-pointer me-2" />
              Generate with AI
            </Button>
          </div>
          {milestones?.ai_response?.milestones?.length > 0 ? (
            milestones.ai_response.milestones.map((value, index) => (
              <div key={index} className="flex items-center gap-2">
                <Input
                  placeholder={`Milestone ${index + 1}`}
                  value={value?.title}
                  onChange={(e) => handleChange(index, e.target.value)}
                  className="flex-1"
                />
                {index !== 0 && (
                  <Button
                    type="button"
                    variant="destructive"
                    size="icon"
                    onClick={() => removeMilestone(index)}
                    title="Remove"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                )}
              </div>
            ))
          ) : (
            <Input
              placeholder="Milestone"
              onChange={(e) => handleChange(e.target.value)}
            />
          )}


          <Button
            variant="link"
            className="text-primary hover:text-primary font-inter w-fit p-0"
            onClick={addMilestone}
          >
            + Add Milestone
          </Button>
        </div>
        <div className='mt-10 grid gap-5'>
          <h1 className='flex items-center text-primary font-bold text-lg'> Additional Information</h1>
          <DescriptionTextAreaWithAI
            label="Success Criteria"
            placeholder="Define success criteria for this initiative"
            required_output="Success_Criteria"
            output="text"
            useRandomOption={true}
          />
          <DescriptionTextAreaWithAI
            label="Risks & Challenges"
            placeholder="Identify potential risks and challenges"
            required_output="Risks_&_Challenges"
            output="text"
            useRandomOption={true}
          />
        </div>
        <div className='mt-10 grid gap-5'>
          <h1 className='flex items-center text-primary font-bold text-lg'> Initiative Preview</h1>
          <div className='border-2 p-4 rounded-lg space-y-3'>
            <div className='flex justify-between items-center'>
              <h3 className='font-semibold'>Initiative Name</h3>
              <Badge variant="secondary" className="bg-gray-300 text-gray-600 hover:bg-gray-300">
                Planning
              </Badge>
            </div>
            <div className='flex justify-between items-center'>
              <h3 className='font-medium'>Strategic Objective</h3>
              <p className='text-sm'>Budget: €0/ €0</p>
            </div>
            <div className='flex justify-between items-center'>
              <h3 className='font-medium'>0/0 tasks completed</h3>
            </div>
            <div className='mt-5 space-y-2'>
              <div className='flex justify-between'>
                <p>Progress (%)</p>
                <p>48 (%)</p>
              </div>
              <Progress value={48} className="h-3 bg-yellow-200" />
            </div>
          </div>
        </div>
        <div className='flex justify-between mt-10 gap-3'>
          <Button variant="secondary" onClick={close}>Cancel</Button>
          <Button className='bg-primary hover:bg-primary/90'>Create Initiative</Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
