import { Button } from "@/components/ui/button";

type FormActionsProps = {
  isSubmitting?: boolean;
  onClear?: () => void;
};

export default function FormActions({ isSubmitting, onClear }: FormActionsProps) {
  return (
    <div className="flex justify-between mt-4">
      <Button
        type="button"
        variant="secondary"
        className="bg-warning text-white px-4 py-2 rounded shadow-none border-none min-w-[84px] hover:bg-warning"
        onClick={onClear}
      >
        Clear
      </Button>
      <div className="flex gap-2">
        {/* <Button
          type="button"
          variant="outline"
          className="border border-primary/30 text-primary px-4 py-2 rounded min-w-[104px] shadow-none"
          disabled={isSubmitting}
        >
          Save as Draft
        </Button> */}
        <Button
          type="submit"
          className="bg-primary text-page px-4 py-2 rounded min-w-[132px] shadow-none border-none hover:bg-secondary/90"
          disabled={isSubmitting}
        >
          Submit for Review
        </Button>
      </div>
    </div>
  );
}
