import { Asterisk } from 'lucide-react';
import type React from 'react';
import { Button } from '@/components/common';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import type { QuestGroup } from '@/lib/types/questionnaire.types';

interface SurveyPreviewProps {
  surveyTitle: string;
  surveyDescription: string;
  groups: QuestGroup[];
}

const SurveyPreview: React.FC<SurveyPreviewProps> = ({
  surveyTitle,
  surveyDescription,
  groups,
}) => {
  return (
    <Card className="bg-white dark:bg-[#161616] border-subtle">
      <CardHeader>
        <CardTitle className="text-accent text-2xl font-bold">
          {surveyTitle || 'Survey Preview'}
        </CardTitle>
        <CardDescription className="text-secondery">
          {surveyDescription || 'Please answer the following questions'}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {groups.map((group, groupIndex) => (
          <Card key={group.id} className="p-6 border-subtle">
            <CardTitle>{group.groupTitle || `Group ${groupIndex + 1}`}</CardTitle>
            {group.groupDescription && (
              <p className="text-muted-foreground mt-2">{group.groupDescription}</p>
            )}
            <div className="space-y-4 mt-4">
              {group.questions.map((question, questionIndex) => (
                <div key={questionIndex} className="p-4 bg-muted rounded-lg">
                  <div className="flex items-start gap-2 mb-3">
                    <h4 className="font-medium flex-1 flex items-center">
                      {question.text || `Question ${questionIndex + 1}`}
                      {question.required && <Asterisk className="h-3 w-3 text-destructive ml-1" />}
                    </h4>
                  </div>

                  {question.type === 'text' && (
                    <Input placeholder="Your answer" disabled className="h-20" />
                  )}

                  {question.type === 'radio' && question.options && (
                    <RadioGroup disabled className="space-y-2">
                      {question.options.map((option, optIndex) => (
                        <div key={optIndex} className="flex items-center gap-2">
                          <RadioGroupItem
                            value={`opt-${optIndex}`}
                            id={`radio-${group.id}-${questionIndex}-${optIndex}`}
                          />
                          <label
                            htmlFor={`radio-${group.id}-${questionIndex}-${optIndex}`}
                            className="text-sm"
                          >
                            {option || `Option ${optIndex + 1}`}
                          </label>
                        </div>
                      ))}
                    </RadioGroup>
                  )}

                  {question.type === 'checkbox' && question.options && (
                    <div className="space-y-2">
                      {question.options.map((option, optIndex) => (
                        <div key={optIndex} className="flex items-center gap-2">
                          <Checkbox
                            id={`checkbox-${group.id}-${questionIndex}-${optIndex}`}
                            disabled
                          />
                          <label
                            htmlFor={`checkbox-${group.id}-${questionIndex}-${optIndex}`}
                            className="text-sm"
                          >
                            {option || `Option ${optIndex + 1}`}
                          </label>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </Card>
        ))}

        <div className="flex justify-between mt-6">
          <Button variant="OUTLINED" disabled>
            Previous
          </Button>
          <Button variant="PRIMARY" disabled className="bg-accent">
            Next
          </Button>
        </div>

        <div className="text-center mt-8 text-muted-foreground">
          <p className="text-sm">
            This is a preview of how your survey will appear to respondents.
          </p>
          <p className="text-sm">Submit buttons are disabled in preview mode.</p>
        </div>
      </CardContent>
    </Card>
  );
};

export default SurveyPreview;
