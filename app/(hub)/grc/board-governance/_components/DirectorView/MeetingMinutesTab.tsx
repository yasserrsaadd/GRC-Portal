import { Button } from '@/components/ui/button';

export function MeetingMinutesTab() {
  const handleOpenDraft = () => {
    // Open draft
    console.log('Open draft');
  };

  const handleApprove = () => {
    // Approve
    console.log('Approve');
  };

  const handleRequestChange = () => {
    // Request change
    console.log('Request change');
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-3 py-12 h-full">
      <p className="text-muted-foreground text-center text-xl">
        Draft minutes available for review.
      </p>
      <div className="flex items-center gap-4">
        <Button variant="outline" onClick={handleOpenDraft}>
          Open Draft
        </Button>
        <Button variant="default" onClick={handleApprove}>
          Approve
        </Button>
        <Button variant="default" onClick={handleRequestChange}>
          Request Change
        </Button>
      </div>
    </div>
  );
}
