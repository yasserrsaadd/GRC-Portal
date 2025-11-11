'use client';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { FormEvent, useState } from 'react';
import { FaEdit } from 'react-icons/fa';
import { toast } from 'sonner';

const EditAnomalyManualInput = () => {
  const [open, setOpen] = useState(false);
  const [consumption, setConsumption] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!consumption) {
      setError('Consumption is required');
      return;
    }

    if (Number(consumption) < 0) {
      setError('Consumption must be positive');
      return;
    }

    setIsSubmitting(true);
    try {
      console.log('Updated anomaly data:', { consumption });
      // Add your API call here
      toast.success('Anomaly data updated successfully');
      setConsumption('');
      setOpen(false);
    } catch (error) {
      toast.error('Failed to update anomaly data');
      console.error('Error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    setConsumption('');
    setError('');
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button className="flex justify-center items-center">
          <FaEdit className="text-xl hover:text-primary cursor-pointer transition-colors" />
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold">Edit Anomaly Input</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Input Section */}
          <div className="space-y-2">
            <Label htmlFor="consumption" className="text-sm font-medium">
              Consumption <span className="text-destructive">*</span>
            </Label>
            <Input
              id="consumption"
              type="number"
              step="any"
              placeholder="Enter consumption value"
              value={consumption}
              onChange={(e) => {
                setConsumption(e.target.value);
                setError('');
              }}
              className={error ? 'border-destructive' : ''}
            />
            {error && <p className="text-sm text-destructive">{error}</p>}
          </div>

          {/* Action Buttons */}
          <DialogFooter className="gap-5">
            <Button
              type="button"
              variant="outline"
              onClick={handleCancel}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? <Spinner /> : 'Save Changes'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EditAnomalyManualInput;
