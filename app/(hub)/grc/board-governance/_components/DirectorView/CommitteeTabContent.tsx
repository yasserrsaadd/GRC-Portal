'use client';

import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { CardItem, TabData } from '@/lib/types/board-governance.types';
import { useState } from 'react';
import { GovernanceCard } from './GovernanceCard';
import { GovernanceDocumentDialog } from './GovernanceDocumentDialog';
import { MeetingPackDialog } from './MeetingPackDialog';

interface CommitteeTabContentProps {
  data: TabData;
}

export function CommitteeTabContent({ data }: CommitteeTabContentProps) {
  const [selectedYear, setSelectedYear] = useState('2025');
  const [showAllMeetings, setShowAllMeetings] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState<string | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedMeeting, setSelectedMeeting] = useState<string | null>(null);
  const [isMeetingDialogOpen, setIsMeetingDialogOpen] = useState(false);

  const filteredMeetings = showAllMeetings
    ? data.meetings
    : data.meetings.filter((m) => m.year === selectedYear);

  const availableYears = [...new Set(data.meetings.map((m) => m.year))].sort(
    (a, b) => parseInt(b) - parseInt(a),
  );

  const handleGovernanceCardClick = (title: string) => {
    setSelectedDocument(title);
    setIsDialogOpen(true);
  };

  const handleMeetingCardClick = (title: string) => {
    setSelectedMeeting(title);
    setIsMeetingDialogOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Meeting Materials Section */}
      <div>
        <div className="mb-4">
          <h3 className="text-xl font-semibold">{data.title}</h3>
          <h4 className="text-muted-foreground">
            Access your meeting materials and governance documents
          </h4>
          <div className="flex items-center space-x-2 mt-4">
            <Select value={selectedYear} onValueChange={setSelectedYear}>
              <SelectTrigger className="w-[120px]">
                <SelectValue placeholder="Year" />
              </SelectTrigger>
              <SelectContent className="border-border">
                {availableYears.map((year) => (
                  <SelectItem key={year} value={year} className="cursor-pointer">
                    {year}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button
              variant={showAllMeetings ? 'default' : 'outline'}
              onClick={() => setShowAllMeetings(!showAllMeetings)}
            >
              All Meetings
            </Button>
          </div>
        </div>
        <div className="border border-border rounded-lg overflow-hidden">
          <div className="bg-primary p-4">
            <h5 className="text-md font-semibold text-white">
              {showAllMeetings ? 'All Meeting Materials' : `${selectedYear} Meeting Materials`}
            </h5>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-6 gap-10 p-8 bg-background">
            {filteredMeetings.length > 0 ? (
              filteredMeetings.map((meeting) => {
                const cardItem: CardItem = {
                  title: meeting.title,
                  subtitle: `${meeting.year} - ${meeting.date}`,
                };
                return (
                  <div
                    key={`${meeting.year}-${meeting.date}-${meeting.title}`}
                    onClick={() => handleMeetingCardClick(meeting.title)}
                    className="cursor-pointer"
                  >
                    <GovernanceCard item={cardItem} />
                  </div>
                );
              })
            ) : (
              <p className="col-span-3 text-center text-muted-foreground py-8">
                No meetings found for {selectedYear}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Governance & Reference Library Section */}
      <div className="border border-border rounded-lg overflow-hidden">
        <div className="bg-primary p-4">
          <h5 className="text-md font-semibold text-white">Governance & Reference Library</h5>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-6 gap-10 p-8 bg-background">
          {data.governanceDocs.map((doc, index) => {
            const cardItem: CardItem = {
              title: doc.title,
            };
            return (
              <div
                key={`${doc.title}-${index}`}
                onClick={() => handleGovernanceCardClick(doc.title)}
                className="cursor-pointer"
              >
                <GovernanceCard item={cardItem} />
              </div>
            );
          })}
        </div>
      </div>

      {/* Governance Document Dialog */}
      <GovernanceDocumentDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        documentTitle={selectedDocument || ''}
      />

      {/* Meeting Pack Dialog */}
      <MeetingPackDialog
        open={isMeetingDialogOpen}
        onOpenChange={setIsMeetingDialogOpen}
        meetingTitle={selectedMeeting || ''}
      />
    </div>
  );
}
