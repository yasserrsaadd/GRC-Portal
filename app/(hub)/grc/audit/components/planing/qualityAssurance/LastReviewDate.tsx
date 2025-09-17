import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function LastReviewDate() {
  return (
    <div className="flex flex-col gap-1">
      <Label className="text-sm font-medium">Last QA Review Date</Label>
      <Input type="date" defaultValue="2024-12-15" className="w-[200px]" />
    </div>
  );
}
