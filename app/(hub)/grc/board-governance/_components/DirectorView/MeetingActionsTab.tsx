import { Badge } from '@/components/ui/badge';

const actions = [
  {
    title: 'Update Comp Policy',
    owner: 'CFO',
    due: '2025-07-01',
    status: 'Open',
  },
  // {
  //   title: 'Review Investment Strategy',
  //   owner: 'CIO',
  //   due: '2025-06-15',
  //   status: 'In Progress',
  // },
  // {
  //   title: 'Board Training Schedule',
  //   owner: 'Corporate Secretary',
  //   due: '2025-08-01',
  //   status: 'Open',
  // },
];

export function MeetingActionsTab() {
  return (
    <div className="space-y-3">
      {actions.map((action, index) => (
        <div
          key={index}
          className="border border-border rounded-lg p-4 flex items-center justify-between"
        >
          <div className="space-y-1">
            <h4 className="text-sm font-medium">{action.title}</h4>
            <p className="text-xs text-muted-foreground">
              Owner: {action.owner} · Due: {action.due}
            </p>
          </div>
          <Badge variant="outline" className="bg-amber-400/20 text-amber-900 px-6 font-normal py-1">
            {action.status}
          </Badge>
        </div>
      ))}
    </div>
  );
}
