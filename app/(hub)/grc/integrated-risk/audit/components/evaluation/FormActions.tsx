import { Button } from "@/components/ui/button";
import { FiSave, FiXCircle } from "react-icons/fi";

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
        className="bg-color-page hover:bg-color-page bg-[#ffab2e] text-white cursor-pointer"
        onClick={onClear}
      >
        <FiXCircle className="mr-2 size-4" /> Clear
      </Button>
      <Button
        type="submit"
        disabled={isSubmitting}
        className="bg-color-page hover:bg-color-page text-color-primary bg-[#066e78] text-white cursor-pointer"
      >
        <FiSave className="mr-2 size-4" />{" "}
        {isSubmitting ? "Saving..." : "Save"}
      </Button>
    </div>
  );
}
