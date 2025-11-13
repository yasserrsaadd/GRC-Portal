'use client';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import useDashboardStore from '@/lib/stores/useDashboardStore';
import { MessageSquare } from 'lucide-react';
import { useMemo } from 'react';
import { Pie, PieChart } from 'recharts';

const chartConfig = {
  comments: {
    label: 'Comments',
  },
  finished: {
    label: 'Finished',
    color: 'hsl(var(--success))',
  },
  upcoming: {
    label: 'Upcoming',
    color: 'hsl(var(--info))',
  },
  pastDue: {
    label: 'Past Due',
    color: 'hsl(var(--danger))',
  },
  incomplete: {
    label: 'Incomplete',
    color: 'hsl(var(--text-subtle))',
  },
} satisfies ChartConfig;

export default function CommentsView() {
  const { comments } = useDashboardStore();

  // Calculate comment stats
  const commentStats = useMemo(() => {
    const finished = comments.filter((c) => c.status === 'Finished').length;
    const upcoming = comments.filter((c) => c.status === 'Upcoming').length;
    const pastDue = comments.filter((c) => c.status === 'Past Due').length;
    const incomplete = comments.filter((c) => c.status === 'Incomplete').length;

    return { finished, upcoming, pastDue, incomplete, total: comments.length };
  }, [comments]);

  const chartData = [
    { status: 'finished', value: commentStats.finished, fill: 'var(--color-finished)' },
    { status: 'upcoming', value: commentStats.upcoming, fill: 'var(--color-upcoming)' },
    { status: 'pastDue', value: commentStats.pastDue, fill: 'var(--color-pastDue)' },
    { status: 'incomplete', value: commentStats.incomplete, fill: 'var(--color-incomplete)' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Finished':
        return 'border-success';
      case 'Upcoming':
        return 'border-info';
      case 'Past Due':
        return 'border-danger';
      case 'Incomplete':
        return 'border-text-subtle';
      default:
        return 'border-border';
    }
  };

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'Finished':
        return 'bg-success/10 text-success';
      case 'Upcoming':
        return 'bg-info/10 text-info';
      case 'Past Due':
        return 'bg-danger/10 text-danger';
      case 'Incomplete':
        return 'bg-muted text-text-muted';
      default:
        return 'bg-muted text-text-muted';
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Comments List */}
      <div className="bg-background rounded-lg border border-border-main p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-text">Comment Priority View</h3>
        </div>

        <div className="space-y-3 max-h-[500px] overflow-y-auto">
          {comments.length > 0 ? (
            comments.map((comment) => (
              <div
                key={comment.id}
                className={`flex items-start justify-between gap-4 p-4 rounded-md border-l-[3px] ${getStatusColor(
                  comment.status
                )} hover:bg-bg-3 transition-colors bg-card`}
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1.5">
                    <h4 className="text-sm font-medium text-text">{comment.name || comment.text}</h4>
                    {comment.category && (
                      <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-accent text-primary whitespace-nowrap">
                        {comment.category}
                      </span>
                    )}
                  </div>
                  {comment.dueDate && (
                    <p className="text-xs text-text-muted">
                      Due: {new Date(comment.dueDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short' })}
                    </p>
                  )}
                </div>
                <span className={`px-3 py-1 text-xs font-medium rounded-full whitespace-nowrap ${getStatusBadgeColor(comment.status)}`}>
                  {comment.status}
                </span>
              </div>
            ))
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <MessageSquare className="w-12 h-12 text-text-muted mb-3" />
              <p className="text-sm text-text-muted">No comments to display</p>
            </div>
          )}
        </div>
      </div>

      {/* Comment Status Breakdown */}
      <Card className="flex flex-col bg-background border-border-main">
        <CardHeader className="items-center pb-0">
          <CardTitle>Comment Status Breakdown</CardTitle>
          <CardDescription>Current Overview</CardDescription>
        </CardHeader>
        <CardContent className="flex-1 pb-0">
          {commentStats.total > 0 ? (
            <ChartContainer config={chartConfig} className="mx-auto aspect-square max-h-[300px]">
              <PieChart>
                <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
                <Pie data={chartData} dataKey="value" nameKey="status" innerRadius={60} outerRadius={100} />
              </PieChart>
            </ChartContainer>
          ) : (
            <div className="flex items-center justify-center h-[300px]">
              <p className="text-sm text-text-muted">No comments to display</p>
            </div>
          )}
        </CardContent>
        <CardFooter className="flex-col gap-4 text-sm pt-4">
          <div className="flex items-center gap-2 leading-none font-medium">
            Total Comments: {commentStats.total}
          </div>

          {/* Status Legend */}
          <div className="grid grid-cols-2 w-full gap-2">
            {[
              { name: 'Finished', count: commentStats.finished, color: 'bg-success' },
              { name: 'Upcoming', count: commentStats.upcoming, color: 'bg-info' },
              { name: 'Past Due', count: commentStats.pastDue, color: 'bg-danger' },
              { name: 'Incomplete', count: commentStats.incomplete, color: 'bg-muted' },
            ].map((status) => (
              <div key={status.name} className="flex gap-2 items-center">
                <span className={`inline-block w-3 h-3 rounded-full ${status.color}`} />
                <span className="text-xs text-text-muted">
                  {status.name} ({status.count})
                </span>
              </div>
            ))}
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
