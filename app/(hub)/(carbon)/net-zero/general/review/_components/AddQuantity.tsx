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
import { Plus } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { toast } from 'sonner';

const AddQuantity = () => {
  const [open, setOpen] = useState(false);
  const [consumption, setConsumption] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const currentQuantity = 309868; // This should come from props or context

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
      console.log('New quantity data:', { consumption });
      // Add your API call here
      toast.success('Quantity added successfully');
      setConsumption('');
      setOpen(false);
    } catch (error) {
      toast.error('Failed to add quantity');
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
        <Button className="flex items-center gap-2">
          <Plus className="w-4 h-4" />
          <span>Add Quantity</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <Plus className="w-5 h-5" />
            Add Quantity
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Current Quantity Display */}
          <div className="bg-muted p-4 rounded-lg space-y-2">
            <h3 className="text-sm font-medium text-muted-foreground">Current Quantity</h3>
            <div className="flex items-baseline gap-2">
              <span className="text-sm text-muted-foreground">Quantity:</span>
              <span className="text-2xl font-bold text-foreground">
                {currentQuantity.toLocaleString()}
              </span>
            </div>
          </div>

          {/* New Quantity Input */}
          <div className="space-y-2">
            <h3 className="text-lg font-bold text-foreground">Add New Quantity Value</h3>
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
          </div>

          {/* Action Buttons */}
          <DialogFooter className="gap-2 sm:gap-0">
            <Button
              type="button"
              variant="outline"
              onClick={handleCancel}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Saving...' : 'Save'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddQuantity;
