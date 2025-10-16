import { Button } from '@/components/common';
import { Textarea } from '@/components/ui/textarea';

function QAIPIntelligence() {
  return (
    <div className="p-4 border border-subtle rounded-md bg-[#FAFBFA] dark:bg-transparent">
      <div className="flex justify-between items-center">
        <h3 className="text-accent text-2xl font-bold">QAIP Intelligence</h3>
        <span className="border border-accent text-accent px-4 py-1 rounded-2xl font-medium">
          Beta
        </span>
      </div>

      <div className="flex flex-col gap-2 mt-4 bg-white dark:bg-transparent p-3 border-subtle border rounded-md">
        <div className="p-4 border border-subtle rounded-md text-muted">
          Al summary appears here based on current ratings, evidence, and critical items.
        </div>
        <Textarea
          placeholder="Ask: What blocks export? Biggest risks by domain? Draft a committee update..."
          className="border-subtle placeholder:text-muted focus-visible:ring-accent min-h-[80px] resize-none"
        />

        <Button variant="PRIMARY" className='ml-auto mt-2'>Ask Copilot</Button>
      </div>
    </div>
  );
}

export default QAIPIntelligence;
