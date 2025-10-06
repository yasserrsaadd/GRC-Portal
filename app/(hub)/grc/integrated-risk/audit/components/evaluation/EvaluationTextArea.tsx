import { Textarea } from "@/components/ui/textarea";
import FormField from "./FormField";

export default function EvaluationTextArea() {
  return (
    <FormField label="Evaluation">
      <Textarea placeholder="Enter Text" className="resize-none" />
    </FormField>
  );
}
