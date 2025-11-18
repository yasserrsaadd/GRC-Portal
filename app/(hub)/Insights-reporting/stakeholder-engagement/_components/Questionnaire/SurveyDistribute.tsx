'use client';

import React, { type ReactNode, useState } from 'react';
import { HiLink, HiOutlineEnvelope } from 'react-icons/hi2';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { DistributeTabValue } from '@/lib/types/questionnaire.types';
import SendInvitations from './SendInvitations';
import SurveyLink from './SurveyLink';

const tabs: { value: DistributeTabValue; label: string; icon: ReactNode }[] = [
  { value: 'surveyLink', label: 'Survey Link', icon: <HiLink /> },
  { value: 'sendInvitations', label: 'Email Invitations', icon: <HiOutlineEnvelope /> },
];

function SurveyDistribute() {
  const [surveyLink, setSurveyLink] = useState<{ url: string } | null>(null);

  return (
    <div className="p-5 bg-background rounded-md border border-border">
      <div>
        <h2 className="font-bold text-2xl">Distribute Survey</h2>
        <p className="text-secondery mt-4">
          Share your survey with your target audience using any of the methods below.
        </p>
      </div>

      <Tabs defaultValue="surveyLink" className="mt-8 flex">
        <TabsList className="flex justify-start w-full h-full border-b border-border p-0 rounded-none">
          <div className="flex items-center">
            {tabs.map((tab) => (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                className="font-normal px-4 py-2 cursor-pointer text-[16px] data-[state=active]:border-b data-[state=active]:border-b-accent rounded-none hover:bg-bg-4 data-[state=active]:bg-primary dark:hover:bg-primary-hover transition-all duration-300 data-[state=active]:text-white data-[state=active]:dark:bg-primary/10 data-[state=active]:dark:border-primary"
              >
                {tab.icon} {tab.label}
              </TabsTrigger>
            ))}
          </div>
        </TabsList>
        {tabs.map((tab) => (
          <TabsContent key={tab.value} value={tab.value} className="mt-5">
            {tab.value === 'surveyLink' ? (
              <SurveyLink setSurveyLink={setSurveyLink} />
            ) : (
              <SendInvitations surveyLink={surveyLink} />
            )}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}

export default SurveyDistribute;
