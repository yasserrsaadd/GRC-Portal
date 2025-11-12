'use client'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { FaEdit } from 'react-icons/fa';
import EditReviewManualInputForm from './EditReviewManualInputForm';
import { useState } from 'react';
const EditReviewManualInput = ({
  status,
  selectedRow,
  selectedItemsId,
}: {
  status: string;
  selectedRow: number;
  selectedItemsId: number | undefined;
}) => {
const [close,setClose] = useState(false)

  return (

    <Dialog open={close} onOpenChange={setClose}>
      <DialogTrigger>
        <FaEdit
          className={`text-xl hover:text-primary ${status !== null ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
        />
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Input</DialogTitle>
        </DialogHeader>
        <EditReviewManualInputForm close={close} setClose={setClose}/>
      </DialogContent>
    </Dialog>
  );
};

export default EditReviewManualInput;
