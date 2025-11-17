'use client';

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { useState } from "react";

export default function Activity() {
  // Activity data
  const activities = [
    {
      id: 1,
      user: 'Sarah Chen',
      action: 'Updated milestone status',
      time: '2 hours ago'
    },
    {
      id: 2,
      user: 'David Kim',
      action: 'Completed technical review',
      time: '1 day ago'
    },
    {
      id: 3,
      user: 'Lisa Wang',
      action: 'Added new risk assessment',
      time: '2 days ago'
    }
  ];

  // Comment state
  const [comment, setComment] = useState('');

  return (
    <div className="p-4">
      {/* Recent Activity Section */}
      <div>
        <h2 className="text-xl font-bold mb-4">Recent Activity</h2>
        <div className="space-y-2">
          {activities.map((activity) => (
            <div
              key={activity.id}
              className="p-4 relative border-l-6 rounded-md border-l-blue-500 bg-active-overlay/80"
            >
              <div className="ml-2">
                <p className="font-medium">{activity.user}</p>
                <p className="text-sm text-muted-foreground">{activity.action}</p>
                <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Comment Section */}
      <div className="mt-8">
        <h2 className="text-xl font-bold mb-4">Add Comment</h2>
        <div className="flex flex-col items-end gap-2">
          <Textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Add a comment or update....."
            rows={3}
          />

          <Button
            disabled={!comment.trim()}
            onClick={() => {
              // Handle comment submission
              console.log('Posting comment:', comment);
              setComment('');
            }}
          >
            Post Comment
          </Button>
        </div>
      </div>
    </div>
  );
}
