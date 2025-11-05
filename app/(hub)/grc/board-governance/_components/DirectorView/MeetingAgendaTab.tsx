import { Button } from '@/components/ui/button';

const agendaItems = [
  'Call to Order',
  'Approval of Previous Minutes',
  'CEO Report',
  'Financial Review',
  'Committee Reports',
  'New Business',
  'Executive Session',
];

export function MeetingAgendaTab() {
  const handleViewDocs = (item: string) => {
    // View docs
    console.log('View docs:', item);
  };

  return (
    <div className="space-y-3">
      {agendaItems.map((item, index) => (
        <div
          key={index}
          className="border border-border rounded-lg p-4 flex items-center justify-between"
        >
          <span className="text-sm font-medium">{item}</span>
          <Button variant="outline" size="sm" onClick={() => handleViewDocs(item)}>
            View Docs
          </Button>
        </div>
      ))}
    </div>
  );
}
