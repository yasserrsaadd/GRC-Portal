import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';

function QAIPIntelligence() {
  return (
    <div className="p-4 border border-border-muted rounded-md bg-[#FAFBFA] dark:bg-transparent">
      <div className="flex justify-between items-center">
        <h3 className="text-primary text-2xl font-bold">QAIP Intelligence</h3>
        <span className="border border-primary text-primary px-4 py-1 rounded-2xl font-medium">
          Beta
        </span>
      </div>

      <div className="flex flex-col gap-2 mt-4 bg-white dark:bg-transparent p-3 border-border-muted border rounded-md">
        <div className="p-4 border border-border-muted rounded-md text-muted">
          Al summary appears here based on current ratings, evidence, and critical items.
        </div>
        <Textarea
          placeholder="Ask: What blocks export? Biggest risks by domain? Draft a committee update..."
          className="border-border-muted placeholder:text-muted focus-visible:ring-accent min-h-[80px] resize-none"
        />

        <Button className="ml-auto mt-2">Ask Copilot</Button>
      </div>
    </div>
  );
}

export default QAIPIntelligence;
