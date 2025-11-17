import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { TeamMember } from '../../types';

interface BudgetInfo {
  total: string;
  used: string;
  remaining: string;
  utilization: number;
}

export default function TeamsBudget() {
  const teamMembers: TeamMember[] = [
    { id: 1, initials: 'SC', name: 'Sarah Chen', role: 'Project Manager', color: 'bg-blue-500' },
    { id: 2, initials: 'DK', name: 'David Kim', role: 'Technical Lead', color: 'bg-green-500' },
    { id: 3, initials: 'LW', name: 'Lisa Wang', role: 'Business Analyst', color: 'bg-purple-500' },
    { id: 4, initials: 'MJ', name: 'Mike Johnson', role: 'Change Manager', color: 'bg-orange-500' }
  ];

  const budget: BudgetInfo = {
    total: '€250,000',
    used: '€180,000',
    remaining: '€70,000',
    utilization: 72
  };

  return (
    <div className="p-4">
      {/* Team Members Section */}
      <div>
        <h2 className="text-xl font-bold mb-4">Team Members</h2>
        <div className="space-y-2">
          {teamMembers.map((member) => (
            <Card key={member.id} className="p-4">
              <div className="flex items-center space-x-3">
                <Avatar className={member.color}>
                  <AvatarFallback className="text-white font-medium bg-transparent">
                    {member.initials}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium">{member.name}</p>
                  <p className="text-sm text-muted-foreground">{member.role}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Budget Overview Section */}
      <div className="mt-8">
        <h2 className="text-xl font-bold mb-4">Budget Overview</h2>

        {/* Budget Allocation */}
        <Card className="p-4 mb-4">
          <h3 className="font-medium mb-2">Budget Allocation</h3>
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center">
              <p className="text-sm text-muted-foreground">Total Budget:</p>
              <p className="text-sm">{budget.total}</p>
            </div>
            <div className="flex justify-between items-center">
              <p className="text-sm text-muted-foreground">Used:</p>
              <p className="text-sm">{budget.used}</p>
            </div>
            <div className="flex justify-between items-center">
              <p className="text-sm text-muted-foreground">Remaining:</p>
              <p className="text-sm text-green-600">{budget.remaining}</p>
            </div>
          </div>
        </Card>

        {/* Budget Utilization */}
        <Card className="p-4">
          <h3 className="font-medium mb-2">Budget Utilization</h3>
          <Progress value={budget.utilization} className="h-2" />
          <p className="text-xs text-muted-foreground mt-1">{budget.utilization}% utilized</p>
        </Card>
      </div>
    </div>
  );
}
