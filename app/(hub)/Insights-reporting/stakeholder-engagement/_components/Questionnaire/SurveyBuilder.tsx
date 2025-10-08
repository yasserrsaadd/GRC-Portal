import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-react';
import type React from 'react';
import { Button } from '@/components/common';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import type { SurveyBuilderProps } from '@/lib/types/questionnaire.types';
import {
  INPUT_CLASS,
  SELECT_CONTENT_CLASS,
  SELECT_ITEM_CLASS,
  SELECT_TRIGGER_CLASS,
  TEXT_AREA_CLASS,
} from '../../utils/styles';

const SurveyBuilder: React.FC<SurveyBuilderProps> = ({
  register,
  errors,
  control,
  oneTimeresponse,
  setValue,
  groups,
  handleGroupTitleChange,
  handleGroupDescriptionChange,
  handleAddGroup,
  removeGroup,
  handleAddQuestion,
  handleQuestionChange,
  handleOptionChange,
  handleAddOption,
  removeQuestion,
  moveQuestionUp,
  moveQuestionDown,
  onSubmit,
}) => {
  return (
    <form onSubmit={onSubmit} className="space-y-6">
      {/* Survey Basic Info */}
      <Card className="bg-white dark:bg-[#161616] border-subtle">
        <CardHeader>
          <CardTitle className="text-xl font-bold">Create Survey</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Survey Title</Label>
            <Input
              id="title"
              placeholder="My Survey"
              {...register('title', { required: 'Survey title is required' })}
              className={INPUT_CLASS}
            />
            {errors.title && <p className="text-sm text-destructive">{errors.title.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Input
              id="description"
              placeholder="Please answer the following questions"
              {...register('description', { required: 'Description is required' })}
              className={INPUT_CLASS}
            />
            {errors.description && (
              <p className="text-sm text-destructive">{errors.description.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="target">Target Audience</Label>
            <Select
              value={control._formValues.target || ''}
              onValueChange={(value) => setValue('target', value)}
            >
              <SelectTrigger className={SELECT_TRIGGER_CLASS}>
                <SelectValue placeholder="Who is this survey for?" />
              </SelectTrigger>
              <SelectContent className={SELECT_CONTENT_CLASS}>
                <SelectItem value="internal" className={SELECT_ITEM_CLASS}>
                  Internal
                </SelectItem>
                <SelectItem value="external" className={SELECT_ITEM_CLASS}>
                  External
                </SelectItem>
              </SelectContent>
            </Select>
            {errors.target && <p className="text-sm text-destructive">{errors.target.message}</p>}
          </div>

          <div className="flex items-center space-x-3">
            <Switch
              id="oneTimeresponse"
              checked={oneTimeresponse}
              onCheckedChange={(checked) => setValue('oneTimeresponse', checked)}
              className="data-[state=checked]:bg-accent cursor-pointer border-subtle"
            />
            <Label htmlFor="oneTimeresponse" className="font-medium">
              One Time Response
            </Label>
            <p className="text-sm text-muted-foreground">
              {oneTimeresponse
                ? 'This survey will accept one response per user'
                : 'This survey will accept multiple responses per user'}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Groups */}
      {groups.map((group, groupIndex) => (
        <Card key={group.id} className="bg-white dark:bg-[#161616] border-subtle space-y-6">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Group {groupIndex + 1}</CardTitle>
            <div className="flex gap-2">
              <Button
                variant="PRIMARY"
                type="button"
                onClick={handleAddGroup}
                className="flex items-center"
              >
                <Plus className="h-4 w-4 mr-1" />
                Add Group
              </Button>
              {groups.length > 1 && (
                <Button
                  type="button"
                  variant="OUTLINED"
                  className="flex items-center"
                  onClick={() => removeGroup(group.id)}
                >
                  <Trash2 className="h-4 w-4 mr-1" />
                  Remove
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor={`group-title-${group.id}`}>Group Title</Label>
              <Input
                id={`group-title-${group.id}`}
                placeholder="General Questions"
                value={group.groupTitle}
                onChange={(e) => handleGroupTitleChange(group.id, e.target.value)}
                className={INPUT_CLASS}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor={`group-description-${group.id}`}>Group Description (Optional)</Label>
              <Textarea
                id={`group-description-${group.id}`}
                placeholder="Please answer the following questions about sustainability"
                value={group.groupDescription}
                onChange={(e) => handleGroupDescriptionChange(group.id, e.target.value)}
                className={TEXT_AREA_CLASS}
              />
            </div>

            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Questions</h3>
              <Button
                type="button"
                variant="PRIMARY"
                onClick={() => handleAddQuestion(group.id)}
                className="flex items-center"
              >
                <Plus className="h-4 w-4 mr-1" />
                Add Question
              </Button>
            </div>

            <div className="space-y-4">
              {group.questions.map((q, questionIndex) => (
                <Card key={questionIndex} className="p-6 space-y-4 border-subtle">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="flex-1 space-y-2">
                      <Label>Your Question</Label>
                      <Input
                        placeholder="Enter Question"
                        value={q.text}
                        onChange={(e) =>
                          handleQuestionChange(group.id, questionIndex, 'text', e.target.value)
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div className="w-full md:w-48 space-y-2">
                      <Label>Question Type</Label>
                      <Select
                        value={q.type}
                        onValueChange={(value) =>
                          handleQuestionChange(group.id, questionIndex, 'type', value)
                        }
                      >
                        <SelectTrigger className={SELECT_TRIGGER_CLASS}>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className={SELECT_CONTENT_CLASS}>
                          <SelectItem value="radio" className={SELECT_ITEM_CLASS}>
                            Radio
                          </SelectItem>
                          <SelectItem value="text" className={SELECT_ITEM_CLASS}>
                            Text
                          </SelectItem>
                          <SelectItem value="checkbox" className={SELECT_ITEM_CLASS}>
                            Checkbox
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {(q.type === 'radio' || q.type === 'checkbox') && (
                    <div className="space-y-2">
                      {q.options.map((opt, optIndex) => (
                        <div key={optIndex} className="flex items-center gap-2">
                          {q.type === 'checkbox' && (
                            <input type="checkbox" disabled className="w-4 h-4 rounded" />
                          )}
                          {q.type === 'radio' && (
                            <input
                              type="radio"
                              disabled
                              className="w-4 h-4 rounded-full"
                              name={`opt-${group.id}-${questionIndex}`}
                            />
                          )}
                          <Input
                            value={opt}
                            placeholder={`Option ${optIndex + 1}`}
                            onChange={(e) =>
                              handleOptionChange(group.id, questionIndex, optIndex, e.target.value)
                            }
                            className={INPUT_CLASS}
                          />
                        </div>
                      ))}
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => handleAddOption(group.id, questionIndex)}
                        className="text-muted-foreground hover:text-foreground flex items-center gap-2 text-sm"
                      >
                        <Plus className="h-3 w-3" />
                        Add option
                      </Button>
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <div className="flex gap-1">
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => moveQuestionUp(group.id, questionIndex)}
                        disabled={questionIndex === 0}
                      >
                        <ArrowUp className="h-4 w-4" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => moveQuestionDown(group.id, questionIndex)}
                        disabled={questionIndex === group.questions.length - 1}
                      >
                        <ArrowDown className="h-4 w-4" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeQuestion(group.id, questionIndex)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="flex items-center gap-2">
                      <Label className="text-sm">Required</Label>
                      <Switch
                        className="data-[state=checked]:bg-accent cursor-pointer border-subtle"
                        checked={q.required}
                        onCheckedChange={(checked) =>
                          handleQuestionChange(group.id, questionIndex, 'required', checked)
                        }
                      />
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}

      {/* Save Button */}
      <div className="flex justify-center pt-6">
        <Button type="submit" variant="PRIMARY">
          Save Survey
        </Button>
      </div>
    </form>
  );
};

export default SurveyBuilder;
