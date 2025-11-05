import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Download } from 'lucide-react';
import { MeetingActionsTab } from './MeetingActionsTab';
import { MeetingAgendaTab } from './MeetingAgendaTab';
import { MeetingBoardBookTab } from './MeetingBoardBookTab';
import { MeetingMinutesTab } from './MeetingMinutesTab';
import { MeetingVotingTab } from './MeetingVotingTab';

interface MeetingPackDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  meetingTitle: string;
}

export function MeetingPackDialog({ open, onOpenChange, meetingTitle }: MeetingPackDialogProps) {
  const handleDownload = () => {
    // Download
    console.log('Download:', meetingTitle);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="lg:max-w-3xl h-[90vh] flex flex-col border-border">
        <div className="border-b border-border-strong pb-4 flex-none">
          <div className="flex items-center justify-between mt-4">
            <DialogTitle className="flex flex-col">
              <span className="font-normal">Meeting Pack</span>
              <span className="text-lg font-semibold">{meetingTitle}</span>
            </DialogTitle>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
              <Button
                variant="default"
                size="sm"
                onClick={handleDownload}
                className="flex items-center gap-2"
              >
                <Download className="h-4 w-4" />
                Download
              </Button>
            </div>
          </div>
        </div>
        <div className="flex-1 flex flex-col mt-2 overflow-hidden">
          <div>
            <Tabs defaultValue="agenda" className=" w-full">
              <TabsList className="grid w-full grid-cols-5 p-2 border border-border h-full bg-transparent">
                <TabsTrigger
                  value="agenda"
                  className="py-2 data-[state=active]:bg-primary/10 data-[state=active]:text-primary"
                >
                  Agenda
                </TabsTrigger>
                <TabsTrigger
                  value="board-book"
                  className="py-2 data-[state=active]:bg-primary/10 data-[state=active]:text-primary"
                >
                  Board Book
                </TabsTrigger>
                <TabsTrigger
                  value="minutes"
                  className="py-2 data-[state=active]:bg-primary/10 data-[state=active]:text-primary"
                >
                  Minutes
                </TabsTrigger>
                <TabsTrigger
                  value="actions"
                  className="py-2 data-[state=active]:bg-primary/10 data-[state=active]:text-primary"
                >
                  Actions
                </TabsTrigger>
                <TabsTrigger
                  value="voting"
                  className="py-2 data-[state=active]:bg-primary/10 data-[state=active]:text-primary"
                >
                  Voting
                </TabsTrigger>
              </TabsList>
              <TabsContent value="agenda" className="flex-1 overflow-y-auto mt-4 p-0">
                <MeetingAgendaTab />
              </TabsContent>
              <TabsContent value="board-book" className="flex-1 overflow-y-auto mt-4 p-0 h-full">
                <MeetingBoardBookTab />
              </TabsContent>
              <TabsContent value="minutes" className="flex-1 overflow-y-auto mt-4 p-0 h-full">
                <MeetingMinutesTab />
              </TabsContent>
              <TabsContent value="actions" className="flex-1 overflow-y-auto mt-4 p-0 h-full">
                <MeetingActionsTab />
              </TabsContent>
              <TabsContent value="voting" className="flex-1 overflow-y-auto mt-4 p-0 h-full">
                <MeetingVotingTab />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
