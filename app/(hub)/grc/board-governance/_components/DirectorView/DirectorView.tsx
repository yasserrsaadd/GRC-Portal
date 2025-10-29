'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { FileText } from 'lucide-react';
import { useState } from 'react';

function DirectorView() {
  const [selectedTab, setSelectedTab] = useState<'board' | 'audit' | 'compensation'>('board');
  const [selectedYear, setSelectedYear] = useState('2025');
  const [showAllMeetings, setShowAllMeetings] = useState(false);

  const tabs = [
    {
      id: 'board' as const,
      title: 'Board of Directors',
      date: 'June 15, 2025',
    },
    {
      id: 'audit' as const,
      title: 'Audit Committee',
      date: 'June 15, 2025',
    },
    {
      id: 'compensation' as const,
      title: 'Compensation Committee',
      date: 'June 15, 2025',
    },
  ];

  const meetingsData: Record<
    'board' | 'audit' | 'compensation',
    Array<{ year: string; date: string; title: string }>
  > = {
    board: [
      { year: '2025', date: 'June 15', title: 'Board Meeting' },
      { year: '2025', date: 'March 20', title: 'Q1 Board Review' },
      { year: '2024', date: 'December 12', title: 'Annual Board' },
    ],
    audit: [
      { year: '2025', date: 'June 15', title: 'Audit Meeting' },
      { year: '2025', date: 'April 10', title: 'Financial Audit' },
      { year: '2024', date: 'November 5', title: 'Year-End Audit' },
    ],
    compensation: [
      { year: '2025', date: 'June 22', title: 'Comp Meeting' },
      { year: '2025', date: 'March 15', title: 'Q1 Comp Review' },
      { year: '2024', date: 'December 10', title: 'Annual Comp' },
    ],
  };

  const governanceData: Record<'board' | 'audit' | 'compensation', Array<{ title: string }>> = {
    board: [{ title: 'Board Charter' }, { title: 'Corporate Governance Guidelines' }],
    audit: [{ title: 'Audit Charter' }, { title: 'Internal Audit Policy' }],
    compensation: [{ title: 'Compensation Charter' }, { title: 'Executive Comp Policy' }],
  };

  const currentMeetings = meetingsData[selectedTab];
  const filteredMeetings = showAllMeetings
    ? currentMeetings
    : currentMeetings.filter((m) => m.year === selectedYear);

  const availableYears = [...new Set(currentMeetings.map((m) => m.year))].sort(
    (a, b) => parseInt(b) - parseInt(a),
  );

  const renderMeetingCard = (meeting: { year: string; date: string; title: string }) => (
    <Card
      key={`${meeting.year}-${meeting.date}`}
      className="h-48 flex flex-col items-center justify-center p-4 border-0 shadow-sm hover:shadow-md transition-shadow bg-gradient-to-br from-white to-gray-50"
    >
      <div className="mb-2 p-2 bg-primary/10 rounded-full">
        <FileText className="h-6 w-6 text-primary" />
      </div>
      <p className="text-sm font-medium text-center mb-1">{meeting.date}</p>
      <p className="text-xs text-muted-foreground text-center">{meeting.title}</p>
    </Card>
  );

  const renderGovernanceCard = (item: { title: string }) => (
    <Card
      key={item.title}
      className="h-48 flex flex-col items-center justify-center p-4 border-0 shadow-sm hover:shadow-md transition-shadow bg-gradient-to-br from-white to-gray-50"
    >
      <div className="mb-2 p-2 bg-primary/10 rounded-full">
        <FileText className="h-6 w-6 text-primary" />
      </div>
      <p className="text-sm font-medium text-center">{item.title}</p>
    </Card>
  );

  const getCommitteeTitle = () => {
    switch (selectedTab) {
      case 'board':
        return 'Board of Directors';
      case 'audit':
        return 'Audit Committee';
      case 'compensation':
        return 'Compensation Committee';
    }
  };

  const renderContent = () => {
    const title = getCommitteeTitle();
    return (
      <div className="space-y-6">
        {/* Meeting Materials Section */}
        <div>
          <div className="mb-4">
            <h3 className="text-xl font-semibold">{title}</h3>
            <h4 className="">Access your meeting materials and governance documents</h4>
            <div className="flex items-center space-x-2 mt-4">
              <Select value={selectedYear} onValueChange={setSelectedYear}>
                <SelectTrigger className="w-[120px]">
                  <SelectValue placeholder="Year" />
                </SelectTrigger>
                <SelectContent>
                  {availableYears.map((year) => (
                    <SelectItem key={year} value={year}>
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
          <div className="border border-border-muted rounded-lg overflow-hidden">
            <div className="bg-primary p-4 text-xl text-white">
              <h5 className="text-md font-semibold">
                {showAllMeetings ? 'All Meeting Materials' : `${selectedYear} Meeting Materials`}
              </h5>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-bg-2">
              {filteredMeetings.map(renderMeetingCard)}
            </div>
          </div>
        </div>

        {/* Governance & Reference Library Section*/}
        <div className="border border-border-muted rounded-lg bg-bg-2 overflow-hidden">
          <div>
            <h5 className="text-md font-semibold mb-4 bg-primary text-white p-4 text-xl">
              Governance & Reference Library
            </h5>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
            {governanceData[selectedTab].map(renderGovernanceCard)}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-bg-light p-4 border-2 border-border-muted rounded-md">
      <h3 className="text-xl font-semibold mb-6">My Boards & Committees</h3>

      {/* Tabs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {tabs.map((tab) => (
          <div
            key={tab.id}
            className={`p-4 bg-white rounded-md border-2 cursor-pointer transition-all ${
              selectedTab === tab.id
                ? 'border-primary bg-primary/5 shadow-md'
                : 'border-border hover:border-border-muted'
            }`}
            onClick={() => setSelectedTab(tab.id)}
          >
            <h4 className="text-lg font-semibold mb-2">{tab.title}</h4>
            <p className="text-sm text-muted-foreground">Next: {tab.date}</p>
          </div>
        ))}
      </div>

      {/* Content Area */}
      <div className="w-full bg-white rounded-md">{renderContent()}</div>
    </div>
  );
}

export default DirectorView;
