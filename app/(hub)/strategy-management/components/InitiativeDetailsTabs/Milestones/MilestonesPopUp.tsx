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
import { useState } from 'react';
import { HiOutlineCalendarDateRange } from 'react-icons/hi2';
import { IoIosCloseCircleOutline } from 'react-icons/io';
import { useAIGeneration } from '../../../hooks';

interface MilestonesPopUpProps {
  opened: boolean;
  close: () => void;
}

interface TextAreaWithAIProps {
  label: string;
  placeholder?: string;
  required_output: string;
  output?: string;
  useRandomOption?: boolean;
  revenue_total?: boolean;
  annual_total?: boolean;
}

export default function MilestonesPopUp({ opened, close }: MilestonesPopUpProps) {
  const { loading, data, generateText } = useAIGeneration();
  const [dueDate, setDueDate] = useState<Date>();

  const DescriptionTextAreaWithAI = ({
    label,
    placeholder,
    required_output,
    output,
    useRandomOption = true,
  }: TextAreaWithAIProps) => {
    const handleGenerate = () => {
      const outputType = useRandomOption
        ? (['refine', 'lengthen', 'shorten'][Math.floor(Math.random() * 3)] as 'refine' | 'lengthen' | 'shorten')
        : undefined;

      generateText(required_output, {
        resources: {
          org_info: {
            company_name: 'test comp',
            annual_revenue_total: Math.floor(Math.random() * 8999) + 1001
          },
          required_output,
          output: output || 'text'
        }
      }, outputType);
    };

    return (
      <div className="relative space-y-2">
        <Label className="font-semibold">{label}</Label>
        <Textarea
          rows={4}
          className="pr-10"
          placeholder={placeholder || "Enter text or N/A if not applicable to you ..."}
          defaultValue={data[required_output]?.ai_response?.result}
          disabled={loading[required_output]}
        />
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={handleGenerate}
          disabled={loading[required_output]}
          className="absolute right-2 top-9 h-8 w-8"
        >
          {loading[required_output] ? (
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

          <DescriptionTextAreaWithAI
            label="Budget (€)"
            placeholder="Write your number here..."
            required_output="Budget"
            output="number"
            useRandomOption={false}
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
  );
}
