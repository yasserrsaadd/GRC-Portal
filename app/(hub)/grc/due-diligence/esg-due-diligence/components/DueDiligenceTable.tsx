'use client';

import { ArrowDown, Loader2, Search } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button } from '@/components/common';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useAlert } from '@/context/alert-context';
import { ReadinessLevel } from '@/lib/constants/readiness-config';
import type { Category } from '@/lib/types/ddiligence.types';
import { INPUT_CLASS } from '../../components/DueDiliStyles';
import { EvidenceUpload } from './EvidenceUpload';
import { OwnerSelect } from './OwnerSelect';
import { ReadinessSelect } from './ReadinessSelect';
import { TagsInput } from './TagsInput';

const API_URL = process.env.NEXT_PUBLIC_S1_URL;
const AUTH_TOKEN = process.env.NEXT_PUBLIC_TOKEN;

interface DueDiligenceTableProps {
  data: Category | null;
  categoryName: string;
  onDataUpdate: () => void;
}

export function DueDiligenceTable({ data, categoryName, onDataUpdate }: DueDiligenceTableProps) {
  const { addAlert } = useAlert();
  const [searchValue, setSearchValue] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [modifiedData, setModifiedData] = useState<Category | null>(data);
  const [evidenceFiles, setEvidenceFiles] = useState<Record<string, File[]>>({});
  const [evidenceUrls, setEvidenceUrls] = useState<Record<string, string>>({});

  useEffect(() => {
    setModifiedData(data);
  }, [data]);

  const handleReadinessChange = (topicId: string, questionId: string, value: string) => {
    if (!modifiedData) return;

    const readinessLevel = ReadinessLevel.find((r) => r.level === value);
    if (!readinessLevel) return;

    const updatedTopics = modifiedData.topics.map((topic) => {
      if (topic.id === topicId) {
        return {
          ...topic,
          questions: topic.questions.map((q) =>
            q.id === questionId ? { ...q, readinessLevel: readinessLevel.id } : q,
          ),
        };
      }
      return topic;
    });

    setModifiedData({ ...modifiedData, topics: updatedTopics });
  };

  const handleActionItemsChange = (topicId: string, questionId: string, items: string[]) => {
    if (!modifiedData) return;

    const updatedTopics = modifiedData.topics.map((topic) => {
      if (topic.id === topicId) {
        return {
          ...topic,
          questions: topic.questions.map((q) =>
            q.id === questionId ? { ...q, actionItems: items } : q,
          ),
        };
      }
      return topic;
    });

    setModifiedData({ ...modifiedData, topics: updatedTopics });
  };

  const handleDueDateChange = (topicId: string, questionId: string, dates: string[]) => {
    if (!modifiedData) return;

    const updatedTopics = modifiedData.topics.map((topic) => {
      if (topic.id === topicId) {
        return {
          ...topic,
          questions: topic.questions.map((q) =>
            q.id === questionId ? { ...q, dueDate: dates } : q,
          ),
        };
      }
      return topic;
    });

    setModifiedData({ ...modifiedData, topics: updatedTopics });
  };

  const handleOwnerChange = (
    topicId: string,
    questionId: string,
    owners: { user_name: string; user_id?: number }[],
  ) => {
    if (!modifiedData) return;

    const updatedTopics = modifiedData.topics.map((topic) => {
      if (topic.id === topicId) {
        return {
          ...topic,
          questions: topic.questions.map((q) =>
            q.id === questionId ? { ...q, owner: owners } : q,
          ),
        };
      }
      return topic;
    });

    setModifiedData({ ...modifiedData, topics: updatedTopics });
  };

  const handleFileChange = (rowId: string, files: File[] | null) => {
    if (files) {
      setEvidenceFiles((prev) => ({ ...prev, [rowId]: files }));
    } else {
      setEvidenceFiles((prev) => {
        const updated = { ...prev };
        delete updated[rowId];
        return updated;
      });
    }
  };

  const handleUrlChange = (rowId: string, url: string) => {
    setEvidenceUrls((prev) => ({ ...prev, [rowId]: url }));
  };

  const uploadEvidence = async (
    rowId: string,
    topicId: string,
    questionId: string,
  ): Promise<void> => {
    const files = evidenceFiles[rowId];
    if (!files || !modifiedData) return;

    const formData = new FormData();
    files.forEach((file) => formData.append('evidence_files', file));

    try {
      const response = await fetch(`${API_URL}/upload_evidence_files`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${AUTH_TOKEN}`,
        },
        body: formData,
      });

      const uploadedFiles = await response.json();

      addAlert({
        type: 'success',
        title: 'Success',
        description: 'Evidence uploaded successfully',
      });

      const fileArray: { name: string; url: string }[] = Object.entries(uploadedFiles).map(
        ([name, url]) => ({
          name,
          url: url as string,
        }),
      );

      const updatedTopics = modifiedData.topics.map((topic) => {
        if (topic.id === topicId) {
          return {
            ...topic,
            questions: topic.questions.map((q) => {
              if (q.id === questionId) {
                const existingUrl = q.evidence?.[1] || null;
                return {
                  ...q,
                  evidence: [fileArray, existingUrl] as [
                    { name: string; url: string }[] | null,
                    string | null,
                  ],
                };
              }
              return q;
            }),
          };
        }
        return topic;
      });

      setModifiedData({ ...modifiedData, topics: updatedTopics });

      // Clear the files from state after successful upload
      setEvidenceFiles((prev) => {
        const updated = { ...prev };
        delete updated[rowId];
        return updated;
      });
    } catch (error) {
      console.error('Upload error:', error);
      addAlert({
        type: 'error',
        title: 'Error',
        description: 'Failed to upload evidence',
      });
      throw error;
    }
  };

  const handleEvidenceDelete = (rowId: string, topicId: string, questionId: string) => {
    if (!modifiedData) return;

    const updatedTopics = modifiedData.topics.map((topic) => {
      if (topic.id === topicId) {
        return {
          ...topic,
          questions: topic.questions.map((q) =>
            q.id === questionId
              ? {
                  ...q,
                  evidence: [null, null] as [{ name: string; url: string }[] | null, string | null],
                }
              : q,
          ),
        };
      }
      return topic;
    });

    setModifiedData({ ...modifiedData, topics: updatedTopics });

    // Clear files and URLs
    setEvidenceFiles((prev) => {
      const updated = { ...prev };
      delete updated[rowId];
      return updated;
    });
    setEvidenceUrls((prev) => {
      const updated = { ...prev };
      delete updated[rowId];
      return updated;
    });
  };

  const saveData = async () => {
    if (!modifiedData) return;

    // Validate action items and due dates match
    const hasValidationError = modifiedData.topics.some((topic) =>
      topic.questions.some(
        (q) => q.actionItems.length !== q.dueDate.length && q.actionItems.length > 0,
      ),
    );

    if (hasValidationError) {
      addAlert({
        type: 'error',
        title: 'Validation Error',
        description: 'Due Date must equal the length of action items.',
      });
      return;
    }

    setIsSaving(true);

    try {
      const response = await fetch(`${API_URL}/post_scope`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${AUTH_TOKEN}`,
          assessmentName: 'ESG Due Diligence',
          categoryName: categoryName,
        },
        body: JSON.stringify(modifiedData),
      });

      const result = await response.json();

      addAlert({
        type: 'success',
        title: 'Success',
        description: result.Message || 'Data saved successfully',
      });

      onDataUpdate();
    } catch (error) {
      console.error('Save error:', error);
      addAlert({
        type: 'error',
        title: 'Error',
        description: 'Failed to save data',
      });
    } finally {
      setIsSaving(false);
    }
  };

  const filteredTopics =
    modifiedData?.topics.filter((topic) =>
      topic.name.toLowerCase().includes(searchValue.toLowerCase()),
    ) || [];

  if (!modifiedData) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-muted-foreground">No data available</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Search Control */}
      <div className="bg-white dark:bg-[#161616] border border-subtle rounded-lg p-4">
        <div className="relative">
          <Input
            placeholder="Search by Topic Area..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            className={`${INPUT_CLASS} pl-10`}
          />
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        </div>
      </div>

      {/* Table with horizontal scroll */}
      <div className="bg-white dark:bg-[#161616] border border-subtle rounded-lg p-4 overflow-x-auto">
        <div className="w-full">
          <Table className="w-full">
            <TableHeader className="[&_tr]:border-subtle">
              <TableRow>
                <TableHead className="w-[200px]">
                  <div className="flex items-center gap-2">
                    Topic Area
                    <ArrowDown size={16} className="text-accent" />
                  </div>
                </TableHead>
                <TableHead className="w-[300px]">
                  <div className="flex items-center gap-2">
                    Assessment Question
                    <ArrowDown size={16} className="text-accent" />
                  </div>
                </TableHead>
                <TableHead className="w-[240px]">
                  <div className="flex items-center gap-2 justify-center">
                    Assessment Level
                    <ArrowDown size={16} className="text-accent" />
                  </div>
                </TableHead>
                <TableHead className="w-[280px]">
                  <div className="flex items-center gap-2 justify-center">
                    Evidence/Notes
                    <ArrowDown size={16} className="text-accent" />
                  </div>
                </TableHead>
                <TableHead className="w-[280px]">
                  <div className="flex items-center gap-2 justify-center">
                    Action Items
                    <ArrowDown size={16} className="text-accent" />
                  </div>
                </TableHead>
                <TableHead className="w-[280px]">
                  <div className="flex items-center gap-2 justify-center">
                    Owner
                    <ArrowDown size={16} className="text-accent" />
                  </div>
                </TableHead>
                <TableHead className="w-[280px]">
                  <div className="flex items-center gap-2 justify-center">
                    Due Date
                    <ArrowDown size={16} className="text-accent" />
                  </div>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTopics.map((topic) =>
                topic.questions.map((question, idx) => {
                  const rowId = `${topic.id}-${question.id}`;
                  const isFirstQuestion = idx === 0;
                  const ownerNames = question.owner?.map((o) => o.user_name) || [];

                  return (
                    <TableRow key={rowId} className="border-subtle">
                      {isFirstQuestion && (
                        <TableCell rowSpan={topic.questions.length} className="font-medium">
                          {topic.name}
                        </TableCell>
                      )}
                      <TableCell className="min-w-[300px] max-w-[300px] whitespace-normal break-words">
                        {question.questionText}
                      </TableCell>
                      <TableCell className="text-center">
                        <div className="flex justify-center">
                          <ReadinessSelect
                            value={question.readinessLevel}
                            onChange={(value) =>
                              handleReadinessChange(topic.id, question.id, value)
                            }
                          />
                        </div>
                      </TableCell>
                      <TableCell>
                        <EvidenceUpload
                          rowId={rowId}
                          existingEvidence={question.evidence}
                          onFileChange={(files) => handleFileChange(rowId, files)}
                          onUrlChange={(url) => handleUrlChange(rowId, url)}
                          onUpload={() => uploadEvidence(rowId, topic.id, question.id)}
                          onDelete={() => handleEvidenceDelete(rowId, topic.id, question.id)}
                        />
                      </TableCell>
                      <TableCell>
                        <TagsInput
                          value={question.actionItems}
                          onChange={(items) =>
                            handleActionItemsChange(topic.id, question.id, items)
                          }
                          placeholder="Enter action item"
                          maxTags={4}
                        />
                      </TableCell>
                      <TableCell>
                        <OwnerSelect
                          currentOwners={ownerNames}
                          onChange={(owners) => handleOwnerChange(topic.id, question.id, owners)}
                        />
                      </TableCell>
                      <TableCell>
                        <div className="space-y-2">
                          <TagsInput
                            value={question.dueDate}
                            onChange={(dates) => handleDueDateChange(topic.id, question.id, dates)}
                            placeholder="Press Enter to add date"
                          />
                          {question.actionItems.length > 0 &&
                            question.actionItems.length !== question.dueDate.length && (
                              <p className="text-xs text-red-500">
                                Due dates must match action items count
                              </p>
                            )}
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                }),
              )}
            </TableBody>
          </Table>
        </div>

        {/* Save Button */}
        <div className="flex justify-end mt-4">
          <Button
            variant="PRIMARY"
            onClick={saveData}
            disabled={isSaving}
            className="min-w-[120px] flex gap-2 items-center justify-center text-lg"
          >
            {isSaving ? (
              <>
                <Loader2 size={16} className="animate-spin mr-2" />
                Saving...
              </>
            ) : (
              'Save'
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
