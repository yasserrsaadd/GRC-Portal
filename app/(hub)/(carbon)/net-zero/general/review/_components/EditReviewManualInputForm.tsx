'use client';

import DatePicker from '@/app/(hub)/grc/integrated-risk/audit/components/evaluation/DatePicker';
import GlobalSelect from '@/components/globalSelect/GlobalSelect';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { Controller, useForm } from 'react-hook-form';
import { toast } from 'sonner';
import AddQuantity from './AddQuantity';

interface EditReviewFormData {
  fromDate: Date | null;
  toDate: Date | null;
  quantity: number | string;
  emissionSource: string;
  activity: string;
  eFactor: string;
  uom: string;
  reportingYear: string;
  locationSpecificity: string;
  sourcePhysical: string;
  sourceService: string;
}

const EditReviewManualInputForm = ({
  close,
  setClose,
}: {
  close: boolean;
  setClose: (value: boolean) => void;
}) => {
  const {
    control,
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<EditReviewFormData>({
    defaultValues: {
      fromDate: null,
      toDate: null,
      quantity: '',
      emissionSource: '',
      activity: '',
      eFactor: '',
      uom: '',
      reportingYear: '',
      locationSpecificity: '',
      sourcePhysical: '',
      sourceService: '',
    },
  });

  const selectFields = [
    { name: 'activity', label: 'Activity', items: [] },
    { name: 'eFactor', label: 'E-Factors', items: [] },
    { name: 'uom', label: 'UOM', items: [] },
    { name: 'reportingYear', label: 'Reporting Year', items: [] },
    { name: 'locationSpecificity', label: 'Location Specificity', items: [] },
    { name: 'sourcePhysical', label: 'Source Physical', items: [] },
    { name: 'sourceService', label: 'Source Service', items: [] },
  ];

  const onSubmit = async (data: EditReviewFormData) => {
    try {
      console.log('Form data:', data);
      // Add your API call here
      toast.success('Data updated successfully');
      reset();
    } catch (error) {
      toast.error('Failed to update data');
      console.error('Error:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Date Range Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="fromDate" className="text-sm font-medium">
            From Date
          </Label>
          <Controller
            name="fromDate"
            control={control}
            rules={{ required: 'From date is required' }}
            render={({ field }) => <DatePicker {...field} />}
          />
          {errors.fromDate && <p className="text-sm text-destructive">{errors.fromDate.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="toDate" className="text-sm font-medium">
            To Date
          </Label>
          <Controller
            name="toDate"
            control={control}
            rules={{ required: 'To date is required' }}
            render={({ field }) => <DatePicker {...field} />}
          />
          {errors.toDate && <p className="text-sm text-destructive">{errors.toDate.message}</p>}
        </div>
      </div>

      {/* Basic Info Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="quantity" className="text-sm font-medium">
            Quantity <span className="text-destructive">*</span>
          </Label>
          <Input
            id="quantity"
            type="number"
            step="any"
            placeholder="Enter quantity"
            {...register('quantity', {
              required: 'Quantity is required',
              min: { value: 0, message: 'Quantity must be positive' },
            })}
            className={errors.quantity ? 'border-destructive' : ''}
          />
          {errors.quantity && <p className="text-sm text-destructive">{errors.quantity.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="emissionSource" className="text-sm font-medium">
            Emission Source <span className="text-destructive">*</span>
          </Label>
          <Input
            id="emissionSource"
            type="text"
            placeholder="Enter emission source"
            {...register('emissionSource', { required: 'Emission source is required' })}
            className={errors.emissionSource ? 'border-destructive' : ''}
          />
          {errors.emissionSource && (
            <p className="text-sm text-destructive">{errors.emissionSource.message}</p>
          )}
        </div>
      </div>

      {/* Select Fields Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {selectFields.map((field) => (
          <div key={field.name} className="space-y-2">
            <Controller
              name={field.name as keyof EditReviewFormData}
              control={control}
              render={({ field: controllerField }) => (
                <GlobalSelect
                  label={field.label}
                  items={field.items}
                  value={controllerField.value as string}
                  onChange={controllerField.onChange}
                />
              )}
            />
          </div>
        ))}
      </div>

      <AddQuantity />

      {/* Action Buttons */}
      <div className="flex justify-end gap-3 pt-4 border-t">
        <Button type="button" variant="outline" onClick={() => setClose(!close)} disabled={isSubmitting}>
          cancel
        </Button>
        <Button type="submit" disabled={isSubmitting} className="min-w-[100px]">
          {isSubmitting ? <Spinner /> : 'Save Changes'}
        </Button>
      </div>
    </form>
  );
};

export default EditReviewManualInputForm;
