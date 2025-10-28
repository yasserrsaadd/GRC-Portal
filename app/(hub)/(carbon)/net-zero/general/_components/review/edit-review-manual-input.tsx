import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { FaEdit } from 'react-icons/fa';
import { useEmissionsReviewStore } from '@/lib/stores/emissionsReviewStore';
import { useEffect } from 'react';
import { IDataset } from '@/lib/types/carbon.types';
import EditReviewManualInputForm from './edit-review-manual-input-form';
import Test from './test';
const EditReviewManualInput = ({
  status,
  selectedRow,
  selectedItemsId,
}: {
  status: string;
  selectedRow: number;
  selectedItemsId: number | undefined;
}) => {


  return (
    <Dialog>
      <DialogTrigger>
        <FaEdit
          className={`hover:text-primary ${status !== null ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
        />
      </DialogTrigger>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800">
        <DialogHeader>
          <DialogTitle>Edit Input</DialogTitle>
        </DialogHeader>
        <Test status={status} selectedRow={selectedRow} selectedItemsId={selectedItemsId} />
        {/* <EditReviewManualInputForm /> */}
      </DialogContent>
    </Dialog>
  );
};

export default EditReviewManualInput;
