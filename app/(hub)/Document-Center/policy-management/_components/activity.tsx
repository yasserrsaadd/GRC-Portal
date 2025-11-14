import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea"
import { useState } from "react";
import { ActivityProps, ActivityType } from '@/lib/types';

export default function Activity({policyDetails}: ActivityProps) {
  const [comment, setComment] = useState<string>('');

  return (
    <div className="p-4 bg-background rounded-xl shadow">
      {/* Recent Activity Section */}
      <div>
        <h2 className="text-xl font-bold mb-4">Recent Activity</h2>
        <div className="space-y-2">
          {policyDetails?.activities?.map((activity: ActivityType) => (
            <div
              key={activity.id}
              className="border border-border-main p-4 relative"
            >
              {/* green vertical line */}
              <span className="absolute left-0 top-0 bottom-0 w-2 bg-success"></span>

              <div className="ml-5">
                <p className="font-medium">{activity.user.name}</p>
                <p className="text-sm text-muted-foreground">{activity.action}</p>
                <p className="text-xs text-muted-foreground/70 mt-1">{new Date(activity.created_at).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Comment Section */}
      <div className="mt-8">
        <h2 className="text-xl font-bold text-text mb-4">Add Comment</h2>
        <div className="relative flex flex-col items-end gap-2">
          <Textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Add a comment or update....."
            className="w-full px-4 py-2 border border-border-main rounded-lg focus:ring-2 focus:ring-accent focus:border-accent resize-none"
            rows={3}
          ></Textarea>

          <Button
            disabled={!comment.trim()}
            onClick={() => {
              // Handle comment submission
              console.log('Posting comment:', comment);
              setComment('');
            }}
            className={`font-medium bg-success hover:bg-success-hover transition duration-200 disabled:cursor-not-allowed`}
          >
            Post Comment
          </Button>
        </div>
      </div>
    </div>
  );
}
