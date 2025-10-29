'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAlert } from '@/context/alert-context';
import Requests from '@/lib/api';
import type { CreateQuesTabValue, CreateSurvey, QuestGroup } from '@/lib/types/questionnaire.types';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import SurveyBuilder from '../_components/Questionnaire/SurveyBuilder';
import SurveyPreview from '../_components/Questionnaire/SurveyPreview';

const tabs: { value: CreateQuesTabValue; label: string }[] = [
  { value: 'builder', label: 'Builder' },
  { value: 'preview', label: 'Preview' },
];

interface FormData {
  title: string;
  description: string;
  target: string;
  oneTimeresponse: boolean;
}

const Page = () => {
  const { addAlert } = useAlert();
  const [activeTab, setActiveTab] = useState<CreateQuesTabValue>('builder');
  const [groups, setGroups] = useState<QuestGroup[]>([
    {
      id: Date.now(),
      groupTitle: '',
      groupDescription: '',
      questions: [{ text: '', type: 'checkbox' as const, options: [''], required: false }],
    },
  ]);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    control,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    defaultValues: {
      title: '',
      description: '',
      oneTimeresponse: true,
      target: '',
    },
  });

  const oneTimeresponse = watch('oneTimeresponse');

  const onSubmit = async (data: FormData) => {
    try {
      // Validate target audience
      if (!data.target || data.target.trim() === '') {
        addAlert({
          type: 'error',
          title: 'Validation Error',
          description: 'Please select a target audience for your survey.',
          duration: 5000,
        });
        return;
      }

      // Validate that we have at least one group with valid questions
      const hasValidGroups = groups.some((group) => {
        const hasGroupTitle = group.groupTitle && group.groupTitle.trim() !== '';
        const hasValidQuestions = group.questions.some((q) => {
          const hasQuestionText = q.text && q.text.trim() !== '';
          const hasValidOptions =
            q.type === 'text' || (q.options && q.options.some((opt) => opt.trim() !== ''));
          return hasQuestionText && hasValidOptions;
        });
        return hasGroupTitle && hasValidQuestions;
      });

      if (!hasValidGroups) {
        addAlert({
          type: 'error',
          title: 'Validation Error',
          description:
            'Please add at least one group with a title and valid questions with options (if applicable).',
          duration: 5000,
        });
        return;
      }

      const validGroups = groups
        .filter((group) => {
          // Only include groups with titles and valid questions
          const hasTitle = group.groupTitle && group.groupTitle.trim() !== '';
          const hasQuestions = group.questions.some((q) => q.text && q.text.trim() !== '');
          return hasTitle && hasQuestions;
        })
        .map((group) => ({
          groupTitle: group.groupTitle || '',
          groupDescription: group.groupDescription || '',
          questions: group.questions
            .filter((q) => q.text && q.text.trim() !== '')
            .map((q) => ({
              text: q.text || '',
              type: q.type,
              required: q.required || false,
              options:
                q.type !== 'text' ? (q.options || []).filter((opt) => opt.trim() !== '') : [],
            })),
        }));

      if (validGroups.length === 0 || validGroups.every((g) => g.questions.length === 0)) {
        addAlert({
          type: 'error',
          title: 'Validation Error',
          description: 'Please add at least one group with valid questions before submitting.',
          duration: 5000,
        });
        return;
      }

      const payload: CreateSurvey = {
        title: data.title || '',
        description: data.description || '',
        target: data.target || '',
        oneTimeresponse: !!data.oneTimeresponse,
        groups: validGroups,
      };

      const response = await Requests.S3.createSurvey(payload);

      addAlert({
        type: 'success',
        title: 'Success!',
        description: 'Survey created successfully.',
        duration: 5000,
      });

      reset();
      setGroups([
        {
          id: Date.now(),
          groupTitle: '',
          groupDescription: '',
          questions: [{ text: '', type: 'checkbox' as const, options: [''], required: false }],
        },
      ]);
    } catch (error: any) {
      console.error('Submit error:', error);
      let errorMessage = 'Failed to create survey. Please try again.';

      if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.message) {
        errorMessage = error.message;
      }

      addAlert({
        type: 'error',
        title: 'Error!',
        description: errorMessage,
        duration: 5000,
      });
    }
  };

  const handleAddGroup = () => {
    const newGroup = {
      id: Date.now(),
      groupTitle: '',
      groupDescription: '',
      questions: [{ text: '', type: 'checkbox' as const, options: [''], required: false }],
    };
    setGroups([...groups, newGroup]);
  };

  const handleGroupTitleChange = (groupId: number, value: string) => {
    setGroups(
      groups.map((group) => (group.id === groupId ? { ...group, groupTitle: value } : group)),
    );
  };

  const handleGroupDescriptionChange = (groupId: number, value: string) => {
    setGroups(
      groups.map((group) => (group.id === groupId ? { ...group, groupDescription: value } : group)),
    );
  };

  const removeGroup = (groupId: number) => {
    if (groups.length === 1) {
      addAlert({
        type: 'error',
        title: 'Warning',
        description: 'You need at least one group in your survey.',
        duration: 5000,
      });
      return;
    }
    setGroups(groups.filter((group) => group.id !== groupId));
  };

  const handleAddQuestion = (groupId: number) => {
    setGroups(
      groups.map((group) =>
        group.id === groupId
          ? {
              ...group,
              questions: [
                ...group.questions,
                { text: '', type: 'checkbox' as const, options: [''], required: false },
              ],
            }
          : group,
      ),
    );
  };

  const handleQuestionChange = (
    groupId: number,
    questionIndex: number,
    field: string,
    value: any,
  ) => {
    setGroups(
      groups.map((group) => {
        if (group.id === groupId) {
          const newQuestions = [...group.questions];
          newQuestions[questionIndex][field] = value;

          if (field === 'type' && value === 'text') {
            newQuestions[questionIndex].options = [];
          }
          if (
            field === 'type' &&
            (value === 'radio' || value === 'checkbox') &&
            (!newQuestions[questionIndex].options ||
              newQuestions[questionIndex].options.length === 0)
          ) {
            newQuestions[questionIndex].options = [''];
          }

          return { ...group, questions: newQuestions };
        }
        return group;
      }),
    );
  };

  const handleOptionChange = (
    groupId: number,
    questionIndex: number,
    optionIndex: number,
    value: string,
  ) => {
    setGroups(
      groups.map((group) => {
        if (group.id === groupId) {
          const newQuestions = [...group.questions];
          newQuestions[questionIndex].options[optionIndex] = value;
          return { ...group, questions: newQuestions };
        }
        return group;
      }),
    );
  };

  const handleAddOption = (groupId: number, questionIndex: number) => {
    setGroups(
      groups.map((group) => {
        if (group.id === groupId) {
          const newQuestions = [...group.questions];
          newQuestions[questionIndex].options.push('');
          return { ...group, questions: newQuestions };
        }
        return group;
      }),
    );
  };

  const removeQuestion = (groupId: number, questionIndex: number) => {
    setGroups(
      groups.map((group) => {
        if (group.id === groupId) {
          const newQuestions = [...group.questions];
          newQuestions.splice(questionIndex, 1);

          const updatedQuestions = newQuestions.length
            ? newQuestions
            : [{ text: '', type: 'checkbox' as const, options: [''], required: false }];

          return { ...group, questions: updatedQuestions };
        }
        return group;
      }),
    );
  };

  const moveQuestionUp = (groupId: number, questionIndex: number) => {
    if (questionIndex === 0) return;

    setGroups(
      groups.map((group) => {
        if (group.id === groupId) {
          const newQuestions = [...group.questions];
          const temp = newQuestions[questionIndex];
          newQuestions[questionIndex] = newQuestions[questionIndex - 1];
          newQuestions[questionIndex - 1] = temp;
          return { ...group, questions: newQuestions };
        }
        return group;
      }),
    );
  };

  const moveQuestionDown = (groupId: number, questionIndex: number) => {
    const group = groups.find((g) => g.id === groupId);
    if (!group || questionIndex >= group.questions.length - 1) return;

    setGroups(
      groups.map((group) => {
        if (group.id === groupId) {
          const newQuestions = [...group.questions];
          const temp = newQuestions[questionIndex];
          newQuestions[questionIndex] = newQuestions[questionIndex + 1];
          newQuestions[questionIndex + 1] = temp;
          return { ...group, questions: newQuestions };
        }
        return group;
      }),
    );
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'builder':
        return (
          <SurveyBuilder
            id="new-survey"
            register={register}
            errors={errors}
            control={control}
            oneTimeresponse={oneTimeresponse}
            setValue={setValue}
            groups={groups}
            handleGroupTitleChange={handleGroupTitleChange}
            handleGroupDescriptionChange={handleGroupDescriptionChange}
            handleAddGroup={handleAddGroup}
            removeGroup={removeGroup}
            handleAddQuestion={handleAddQuestion}
            handleQuestionChange={handleQuestionChange}
            handleOptionChange={handleOptionChange}
            handleAddOption={handleAddOption}
            removeQuestion={removeQuestion}
            moveQuestionUp={moveQuestionUp}
            moveQuestionDown={moveQuestionDown}
            onSubmit={handleSubmit(onSubmit)}
          />
        );
      case 'preview':
        return (
          <SurveyPreview
            surveyTitle={watch('title')}
            surveyDescription={watch('description')}
            groups={groups}
          />
        );
      default:
        return null;
    }
  };

  return (
    <Tabs
      value={activeTab}
      onValueChange={(value: string) => setActiveTab(value as CreateQuesTabValue)}
      className="mt-8 flex flex-col"
    >
      <TabsList className="flex justify-between w-full h-auto gap-4 items-start">
        <h1 className="font-bold text-3xl text-accent flex-1">Survey System</h1>
        <div className="flex gap-4 flex-shrink-0">
          {tabs.map((tab) => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              className="px-4 py-2 border border-subtle bg-white dark:bg-black data-[state=active]:border-accent data-[state=active]:text-accent data-[state=active]:bg-[#E0F0F8] cursor-pointer text-[16px]"
            >
              {tab.label}
            </TabsTrigger>
          ))}
        </div>
      </TabsList>
      {tabs.map((tab) => (
        <TabsContent key={tab.value} value={tab.value} className="mt-5 border-t border-subtle pt-4">
          {renderTabContent()}
        </TabsContent>
      ))}
    </Tabs>
  );
};

export default Page;
