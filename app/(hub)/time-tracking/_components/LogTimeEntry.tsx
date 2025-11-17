import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useAlert } from '@/context/alert-context';
import { useTimeTracking } from '@/context/TimeTrackingContext';
import Requests from '@/lib/api';
import type { EntryData } from '@/lib/types/timetracking.types';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { CalendarIcon, Plus } from 'lucide-react';
import { useState } from 'react';

interface ActivityType {
  id: string;
  name: string;
}

function LogTimeEntry() {
  const { addAlert } = useAlert();
  const { triggerRefresh } = useTimeTracking();
  const [activityTypes, setActivityTypes] = useState<ActivityType[]>([
    { id: '1', name: 'Development' },
    { id: '2', name: 'Meeting' },
    { id: '3', name: 'Code Review' },
    { id: '4', name: 'Planning' },
    { id: '5', name: 'Fieldwork' },
    { id: '6', name: 'Review' },
    { id: '7', name: 'Reporting' },
    { id: '8', name: 'Risk Assessment' },
    { id: '9', name: 'Compliance Check' },
    { id: '10', name: 'Documentation' },
    { id: '11', name: 'Research' },
  ]);

  const [formData, setFormData] = useState({
    date: new Date(),
    activity_type: '',
    engagement: '',
    hours_worked: '0.0',
    description: '',
  });

  const [errors, setErrors] = useState({
    activity_type: '',
    engagement: '',
    description: '',
  });

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [customActivityName, setCustomActivityName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleAddCustomActivity = () => {
    if (customActivityName.trim()) {
      const newActivity: ActivityType = {
        id: Date.now().toString(),
        name: customActivityName.trim(),
      };
      setActivityTypes([...activityTypes, newActivity]);
      setFormData({ ...formData, activity_type: newActivity.id });
      setCustomActivityName('');
      setIsDialogOpen(false);
    }
  };

  const validateForm = () => {
    const newErrors = {
      activity_type: '',
      engagement: '',
      description: '',
    };

    if (!formData.activity_type) {
      newErrors.activity_type = 'Activity type is required';
    }
    if (!formData.engagement.trim()) {
      newErrors.engagement = 'Engagement is required';
    }
    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }

    setErrors(newErrors);
    return !Object.values(newErrors).some((error) => error !== '');
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    const submissionData: EntryData = {
      date: format(formData.date, 'yyyy-MM-dd'),
      activity_type: activityTypes.find((act) => act.id === formData.activity_type)?.name || '',
      engagement: formData.engagement,
      hours_worked: parseFloat(formData.hours_worked) || 0.0,
      description: formData.description,
    };

    try {
      const result = await Requests.TimeTracking.createNewEntry(submissionData);

      if (!result || result.success === false) {
        addAlert({
          title:
            'This engagement and date already exists or error occurred while creating the entry.',
          type: 'error',
          duration: 5000,
        });
        setIsSubmitting(false);
        return;
      }

      addAlert({
        title: 'Entry created successfully!',
        type: 'success',
        duration: 5000,
      });

      // Trigger refresh
      triggerRefresh();

      setFormData({
        date: new Date(),
        activity_type: '',
        engagement: '',
        hours_worked: '0.0',
        description: '',
      });
      setErrors({
        activity_type: '',
        engagement: '',
        description: '',
      });
    } catch (error: any) {
      let errorMessage = 'Failed to create entry.';

      if (error.response?.data?.error) {
        errorMessage = error.response.data.error;
      } else if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.message) {
        errorMessage = error.message;
      }

      addAlert({
        title: errorMessage,
        type: 'error',
        duration: 5000,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleActivityTypeChange = (value: string) => {
    if (value === 'add_custom') {
      setIsDialogOpen(true);
    } else {
      setFormData({ ...formData, activity_type: value });
      setErrors({ ...errors, activity_type: '' });
    }
  };

  return (
    <div className="bg-bg-light rounded-md p-5 border border-border">
      <div className="mb-8">
        <h3 className="text-primary font-bold text-xl">Log Time Entry</h3>
      </div>
      <div className="space-y-6">
        {/* Date and Activity Type */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label className="text-text-muted">Date</Label>
            <Popover>
              <PopoverTrigger asChild className="border-border-main text-text-muted">
                <Button
                  variant="outline"
                  className={cn('bg-transparent w-full justify-start text-left font-normal')}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {format(formData.date, 'PPP')}
                </Button>
              </PopoverTrigger>
              <PopoverContent
                className="w-auto p-0 bg-background border-border-muted "
                align="start"
              >
                <Calendar
                  mode="single"
                  selected={formData.date}
                  onSelect={(date) => setFormData({ ...formData, date: date || new Date() })}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          <div className="space-y-2">
            <Label className="text-text-muted" htmlFor="engagement">
              Engagement *
            </Label>
            <Input
              placeholder="Enter engagement title"
              id="engagement"
              type="text"
              value={formData.engagement}
              onChange={(e) => {
                setFormData({ ...formData, engagement: e.target.value });
                setErrors({ ...errors, engagement: '' });
              }}
              className={`focus-visible:ring-0 border-border-main text-text-muted ${errors.engagement ? 'border-danger' : ''}`}
            />
            {errors.engagement && <p className="text-sm text-danger">{errors.engagement}</p>}
          </div>
        </div>

        {/* Engagement and Hours Worked */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label className="text-text-muted" htmlFor="activity_type">
              Activity Type *
            </Label>
            <Select value={formData.activity_type} onValueChange={handleActivityTypeChange}>
              <SelectTrigger
                id="activity_type"
                className={`w-full border-border-main text-text-muted ${errors.activity_type ? 'border-danger' : ''}`}
              >
                <SelectValue placeholder="Select activity type" />
              </SelectTrigger>
              <SelectContent className="border-border bg-background">
                {activityTypes.map((type) => (
                  <SelectItem key={type.id} value={type.id} className="cursor-pointer text-text-muted">
                    {type.name}
                  </SelectItem>
                ))}
                <SelectItem value="add_custom" className="cursor-pointer hover:text-primary text-text-muted">
                  + Add Custom Activity Type
                </SelectItem>
              </SelectContent>
            </Select>
            {errors.activity_type && <p className="text-sm text-danger">{errors.activity_type}</p>}
          </div>

          <div className="space-y-2">
            <Label className="text-text-muted" htmlFor="hours_worked">
              Hours Worked
            </Label>
            <Input
              id="hours_worked"
              type="number"
              step="0.1"
              min="0"
              placeholder="0.0"
              value={formData.hours_worked}
              onChange={(e) => {
                setFormData({ ...formData, hours_worked: e.target.value });
              }}
              className="focus-visible:ring-0 border-border-main text-text-muted"
            />
          </div>
        </div>

        {/* Description */}
        <div className="space-y-2">
          <Label className="text-text-muted" htmlFor="description">
            Description *
          </Label>
          <Textarea
            placeholder="Add notes..."
            id="description"
            rows={4}
            value={formData.description}
            onChange={(e) => {
              setFormData({ ...formData, description: e.target.value });
              setErrors({ ...errors, description: '' });
            }}
            className={`focus-visible:ring-0 border-border-main text-text-muted ${errors.description ? 'border-danger' : ''}`}
          />
          {errors.description && <p className="text-sm text-danger">{errors.description}</p>}
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between items-center">
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button
                variant="ghost"
                className="text-primary hover:text-primary px-8 duration-300 transition-all hover:translate-y-0.5"
              >
                <Plus className="w-4 h-4 mr-1" />
                Add Activity Type
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-bg-light border-border lg:max-w-2xl">
              <DialogHeader>
                <DialogTitle className="border-b border-border pb-3">
                  Add Custom Activity Type
                </DialogTitle>
              </DialogHeader>
              <div className="">
                <div className="space-y-2">
                  <p className="font-medium mb-5 text-[13px] text-text-muted">
                    Create a one-off or reusable activity (e.g., "Client Workshop", "Dev
                    Debugging").
                  </p>
                  <Label htmlFor="custom_activity" className="text-text-muted">
                    Activity Type Name
                  </Label>
                  <Input
                    id="custom_activity"
                    value={customActivityName}
                    onChange={(e) => setCustomActivityName(e.target.value)}
                    placeholder="e.g., Documentation"
                    className="focus-visible:ring-0 border-border-muted"
                  />
                </div>
              </div>

              <div className="flex justify-between mt-2">
                <Button
                  type="button"
                  variant="outline"
                  className="duration-300 transition-all hover:translate-y-0.5"
                  onClick={() => setIsDialogOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="button"
                  className="px-8 duration-300 transition-all hover:translate-y-0.5 dark:text-white"
                  onClick={handleAddCustomActivity}
                >
                  Add
                </Button>
              </div>
            </DialogContent>
          </Dialog>

          <Button
            type="button"
            className="px-8 duration-300 transition-all hover:translate-y-0.5 dark:text-white"
            onClick={handleSubmit}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Submitting...' : 'Submit'}
          </Button>
        </div>
      </div>
    </div>
  );
}

export default LogTimeEntry;
