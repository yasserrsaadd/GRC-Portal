'use client';

import { CalendarIcon } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { AnalyticsProps } from '@/lib/types/questionnaire.types';

function Response({ survey, analytics }: AnalyticsProps) {
  const responses = survey || [];

  if (!responses || responses.length === 0) {
    return (
      <Alert className="mt-5 bg-[#228BE6] text-white font-semibold p-4">
        <AlertDescription className="flex items-center gap-2">
          <CalendarIcon size={24} />
          This survey hasn&apos;t received any responses yet. Check back later or share the survey
          with more participants.
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h3 className="text-xl font-semibold">
            {responses.length} {responses.length === 1 ? 'Response' : 'Responses'}
          </h3>
        </div>
        <Badge variant="default" className="bg-[#40C057] text-white">
          {analytics?.completionStats?.averageCompletion || 0}% Avg. Completion
        </Badge>
      </div>

      {responses.map((response: any, index: number) => (
        <Card key={response._id} className="shadow-sm border-subtle bg-white dark:bg-[#161616]">
          <CardHeader className="flex flex-row items-center justify-between p-4">
            <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10  bg-[#E8F3FC]">
                <AvatarFallback className="text-[#228BE6]">
                  {response.whoResponse ? response.whoResponse.charAt(0).toUpperCase() : 'R'}
                </AvatarFallback>
              </Avatar>
              <div>
                <CardTitle className="text-base font-medium">
                  {response.whoResponse || `Respondent #${index + 1}`}
                </CardTitle>
                <CardDescription className="flex items-center gap-1 text-xs">
                  <CalendarIcon className="h-3 w-3" />
                  {new Date(response.createdAt).toLocaleDateString()} at{' '}
                  {new Date(response.createdAt).toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </CardDescription>
              </div>
            </div>
            <Badge
              variant="outline"
              className="text-sm bg-[#228BE6] border-none text-white uppercase"
            >
              {response.survey?.target || 'General'}
            </Badge>
          </CardHeader>
          <CardContent className="p-0">
            {/* Accordion */}
            <Accordion type="single" collapsible className="w-full">
              {response.answers?.map((answer: any) => (
                <AccordionItem key={answer._id} value={answer._id} className="border-subtle">
                  <AccordionTrigger className="px-4 py-3 hover:no-underline cursor-pointer text-muted">
                    <div className="flex items-center justify-between w-full">
                      <span className="text-left text-sm font-medium">{answer.question?.text}</span>
                      <Badge
                        variant={answer.response ? 'default' : 'secondary'}
                        className={answer.response ? 'bg-[#40C057] text-white' : 'border-subtle'}
                      >
                        {answer.response ? 'Answered' : 'No answer'}
                      </Badge>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-4 py-3 space-y-2 bg-[#E8F3FC] dark:bg-[#161619]">
                    <div className="flex items-center gap-2">
                      <Badge
                        variant={answer.question?.required ? 'destructive' : 'secondary'}
                        className="text-xs bg-[#FA5252] text-white uppercase"
                      >
                        {answer.question?.required ? 'Required' : 'Optional'}
                      </Badge>
                      <Badge
                        variant="outline"
                        className="text-xs bg-[#868E96] uppercase text-white border-none"
                      >
                        {answer.question?.type}
                      </Badge>
                    </div>
                    <div className="p-3 bg-muted rounded-md font-semibold text-secondery">
                      {answer.response ? (
                        <p className="text-sm">{answer.response}</p>
                      ) : (
                        <p className="text-sm text-muted-foreground italic">No response provided</p>
                      )}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default Response;
