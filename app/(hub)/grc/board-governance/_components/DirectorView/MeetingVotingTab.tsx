import { Button } from '@/components/ui/button';
import { useState } from 'react';

type VoteOption = 'for' | 'against' | 'abstain' | null;

export function MeetingVotingTab() {
  const [selectedVote, setSelectedVote] = useState<VoteOption>(null);

  const handleVote = (vote: VoteOption) => {
    setSelectedVote(vote);
    // Vote
    console.log('Vote:', vote);
  };

  return (
    <div className="space-y-3 h-full py-8 flex items-center justify-center">
      <div className="text-center">
        <h3 className="text-lg font-semibold mb-3">Resolution: Approve 2025 Budget</h3>
        <div className="flex items-center justify-center gap-3 mb-3">
          <Button
            variant={selectedVote === 'for' ? 'default' : 'outline'}
            onClick={() => handleVote('for')}
            className="min-w-[100px]"
          >
            For
          </Button>
          <Button
            variant={selectedVote === 'against' ? 'default' : 'outline'}
            onClick={() => handleVote('against')}
            className="min-w-[100px]"
          >
            Against
          </Button>
          <Button
            variant={selectedVote === 'abstain' ? 'default' : 'outline'}
            onClick={() => handleVote('abstain')}
            className="min-w-[100px]"
          >
            Abstain
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">Quorum: Simple majority · Closing: 24h</p>
      </div>
    </div>
  );
}
