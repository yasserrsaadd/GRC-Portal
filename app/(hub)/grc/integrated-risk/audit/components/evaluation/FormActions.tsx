import { Button } from "@/components/ui/button";
import { FiSave, FiXCircle } from 'react-icons/fi';


export default function FormActions() {
  return (
    <div className="flex justify-between mt-4">
      <Button variant="secondary" className="bg-color-page hover:bg-color-page text-color-primary">
        <FiXCircle className="mr-2 size-4" /> Clear
      </Button>
      <Button className="bg-color-page hover:bg-color-page text-color-primary">
        <FiSave className="mr-2 size-4" /> Save
      </Button>
    </div>
  );
}
