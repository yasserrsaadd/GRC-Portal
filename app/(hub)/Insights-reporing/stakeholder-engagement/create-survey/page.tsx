"use client"

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAlert } from "@/context/alert-context";
import { CreateQuesTabValue, QuestGroup, BuilderQuestion } from "@/lib/types/questionnaire.types";
import SurveyBuilder from "../_components/Questionnaire/SurveyBuilder";
import SurveyPreview from "../_components/Questionnaire/SurveyPreview";

// API client using environment variables
const API_URL = process.env.NEXT_PUBLIC_S3_URL;
const AUTH_TOKEN = process.env.NEXT_PUBLIC_TOKEN;

const tabs: { value: CreateQuesTabValue; label: string }[] = [
  { value: "builder", label: "Builder" },
  { value: "preview", label: "Preview" },
];

interface FormData {
  title: string;
  description: string;
  target: string;
  oneTimeresponse: boolean;
}

const Page = () => {
  const { addAlert } = useAlert();
  const [activeTab, setActiveTab] = useState<CreateQuesTabValue>("builder");
  const [groups, setGroups] = useState<QuestGroup[]>([
    {
      id: Date.now(),
      groupTitle: "",
      groupDescription: "",
      questions: [
        { text: "", type: "checkbox" as const, options: [""], required: false },
      ],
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
      title: "",
      description: "",
      oneTimeresponse: true,
      target: "",
    },
  });

  const oneTimeresponse = watch("oneTimeresponse");

  // onSubmit handler
  const onSubmit = async (data: FormData) => {
    try {
      const validGroups = groups.map((group) => ({
        groupTitle: group.groupTitle || "",
        groupDescription: group.groupDescription || "",
        questions: (group.questions || []).map((q) => ({
          text: q.text || "",
          type: q.type,
          required: q.required || false,
          ...(q.type !== "text" && { options: q.options || [] }),
        })),
      }));

      const payload = {
        title: data.title || "",
        description: data.description || "",
        target: data.target || "",
        oneTimeresponse: !!data.oneTimeresponse,
        groups: validGroups,
      };


      const response = await fetch(`${API_URL}/surveys`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${AUTH_TOKEN}`,
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Failed to create survey: ${response.status}`);
      }

      addAlert({
        type: 'success',
        title: "Success!",
        description: "Survey created successfully.",
      });

      reset();
      setGroups([
        {
          id: Date.now(),
          groupTitle: "",
          groupDescription: "",
          questions: [
            { text: "", type: "checkbox" as const, options: [""], required: false },
          ],
        },
      ]);
    } catch (error) {
      addAlert({
        type: 'error',
        title: "Error!",
        description: "Failed to create survey. Please, add a group of questions.",
      });
    }
  };

  const handleAddGroup = () => {
    const newGroup = {
      id: Date.now(),
      groupTitle: "",
      groupDescription: "",
      questions: [
        { text: "", type: "checkbox" as const, options: [""], required: false },
      ],
    };
    setGroups([...groups, newGroup]);
  };

  const handleGroupTitleChange = (groupId: number, value: string) => {
    setGroups(
      groups.map((group) =>
        group.id === groupId ? { ...group, groupTitle: value } : group
      )
    );
  };

  const handleGroupDescriptionChange = (groupId: number, value: string) => {
    setGroups(
      groups.map((group) =>
        group.id === groupId ? { ...group, groupDescription: value } : group
      )
    );
  };

  const removeGroup = (groupId: number) => {
    if (groups.length === 1) {
      addAlert({
        type: 'error',
        title: "Warning",
        description: "You need at least one group in your survey.",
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
              { text: "", type: "checkbox" as const, options: [""], required: false },
            ],
          }
          : group
      )
    );
  };


  const handleQuestionChange = (
    groupId: number,
    questionIndex: number,
    field: string,
    value: any
  ) => {
    setGroups(
      groups.map((group) => {
        if (group.id === groupId) {
          const newQuestions = [...group.questions];
          newQuestions[questionIndex][field] = value;

          if (field === "type" && value === "text") {
            newQuestions[questionIndex].options = [];
          }
          if (
            field === "type" &&
            (value === "radio" || value === "checkbox") &&
            (!newQuestions[questionIndex].options ||
              newQuestions[questionIndex].options.length === 0)
          ) {
            newQuestions[questionIndex].options = [""];
          }

          return { ...group, questions: newQuestions };
        }
        return group;
      })
    );
  };

  const handleOptionChange = (
    groupId: number,
    questionIndex: number,
    optionIndex: number,
    value: string
  ) => {
    setGroups(
      groups.map((group) => {
        if (group.id === groupId) {
          const newQuestions = [...group.questions];
          newQuestions[questionIndex].options[optionIndex] = value;
          return { ...group, questions: newQuestions };
        }
        return group;
      })
    );
  };

  const handleAddOption = (groupId: number, questionIndex: number) => {
    setGroups(
      groups.map((group) => {
        if (group.id === groupId) {
          const newQuestions = [...group.questions];
          newQuestions[questionIndex].options.push("");
          return { ...group, questions: newQuestions };
        }
        return group;
      })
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
            : [{ text: "", type: "checkbox" as const, options: [""], required: false }];

          return { ...group, questions: updatedQuestions };
        }
        return group;
      })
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
      })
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
      })
    );
  };

  // Render tab content
  const renderTabContent = () => {
    switch (activeTab) {
      case "builder":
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
      case "preview":
        return (
          <SurveyPreview
            surveyTitle={watch("title")}
            surveyDescription={watch("description")}
            groups={groups}
          />
        );
      default:
        return null;
    }
  };

  return (
    <Tabs value={activeTab} onValueChange={(value: string) => setActiveTab(value as CreateQuesTabValue)} className="mt-8 flex flex-col">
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