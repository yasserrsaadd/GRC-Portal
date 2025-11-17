'use client';

import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import { AIIcon } from '@/public/assets/icons';
import { format } from 'date-fns';
import Cookies from 'js-cookie';
import { useState } from 'react';
import { HiOutlineCalendarDateRange } from 'react-icons/hi2';
import { IoIosCloseCircleOutline } from 'react-icons/io';

export default function MilestonesPopUp({ opened, close }) {
  const [milestones, setMilestones] = useState(['']);
  const [InputDatatAI, setInputData] = useState({});
  const [loadingInputAI, setLoading] = useState({});
  const [dueDate, setDueDate] = useState();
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
            <DialogTitle className='font-bold text-xl font-inter'>Add Milestone</DialogTitle>
            <Button variant='ghost' size='icon' onClick={close} className='h-auto w-auto p-0'>
              <IoIosCloseCircleOutline size={22} />
            </Button>
          </div>
        </DialogHeader>
        <div className='mt-6 grid gap-5'>

          <div className="space-y-2">
            <Label>Milestone Name <span className="text-red-500">*</span></Label>
            <Input placeholder="Enter the Name" />
          </div>

          <div className="space-y-2">
            <Label>Assignees <span className="text-red-500">*</span></Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="e.g, Alaa Mohamed" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="assignee1">Assignees1</SelectItem>
                <SelectItem value="assignee2">Assignees2</SelectItem>
                <SelectItem value="assignee3">Assignees3</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* <TextInput
                    label="Description"
                    required
                    // description="Input description"
                    placeholder="Describe the Strategic Initiative and it’s purpose"
                /> */}
          <DescriptionTextAreaWithAI
            label="Budget (€)"
            placeholder="Write your number here..."
            required_output="Budget (€)"
            output="number"
            useRandomOption={false}
            annual_total={true}
            revenue_total={true}
          />
          <DescriptionTextAreaWithAI
            label="Description"
            placeholder="Write your idea here..."
            required_output="description"
            output="text"
            useRandomOption={true}
          />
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
        </div>
        <div className='flex justify-between mt-10 gap-3'>
          <Button variant="secondary" onClick={close}>Cancel</Button>
          <Button className='bg-primary hover:bg-primary/90'>Save</Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
