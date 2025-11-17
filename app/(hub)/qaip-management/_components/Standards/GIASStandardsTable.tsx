'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Spinner } from '@/components/ui/spinner';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Textarea } from '@/components/ui/textarea';
import { useAlert } from '@/context/alert-context';
import { RatingType } from '@/lib/types/qaip.types';
import { cn } from '@/lib/utils';
import { useGIASAssessmentStore } from '@/store/qaip/GIASAssessmentStore';
import { FileEdit, FilePlus, Link2, Upload } from 'lucide-react';
import { useState } from 'react';

const ratingOptions: RatingType[] = [
  'Conforms',
  'Generally Conforms',
  'Partially Conforms',
  'Does Not Conform',
  'Not Assessed',
];

export default function GIASStandardsTable() {
  const { addAlert } = useAlert();
  const {
    currentAssessment: data,
    assessmentMode,
    isLoading,
    updateAssessment: setData,
    submitAssessment,
    updateExistingAssessment,
    resetAssessment,
    clearAssessment,
  } = useGIASAssessmentStore();

  const [isSubmitting, setIsSubmitting] = useState(false);

  // update rating
  const updateDomainRating = (domainId: string, rating: RatingType | '') => {
    if (!data) return;
    const updated = { ...data };
    const domain = updated.assessment.find((d) => d.id === domainId);
    if (domain) domain.rating = rating;
    setData(updated);
  };

  const updateDomainNotes = (domainId: string, notes: string) => {
    if (!data) return;
    const updated = { ...data };
    const domain = updated.assessment.find((d) => d.id === domainId);
    if (domain) domain.notes = notes;
    setData(updated);
  };

  const updateDomainFile = (domainId: string, file: File | null) => {
    if (!data) return;
    const updated = { ...data };
    const domain = updated.assessment.find((d) => d.id === domainId);
    if (domain) domain.evidenceFile = file;
    setData(updated);
  };

  const updateDomainUrl = (domainId: string, url: string) => {
    if (!data) return;
    const updated = { ...data };
    const domain = updated.assessment.find((d) => d.id === domainId);
    if (domain) domain.evidenceUrl = url;
    setData(updated);
  };

  const updateStandardRating = (
    domainId: string,
    principleIndex: number,
    standardIndex: number,
    rating: RatingType | '',
  ) => {
    if (!data) return;
    const updated = { ...data };
    const domain = updated.assessment.find((d) => d.id === domainId);
    if (domain?.principles[principleIndex]?.standards[standardIndex]) {
      domain.principles[principleIndex].standards[standardIndex].rating = rating;
    }
    setData(updated);
  };

  const updateStandardNotes = (
    domainId: string,
    principleIndex: number,
    standardIndex: number,
    notes: string,
  ) => {
    if (!data) return;
    const updated = { ...data };
    const domain = updated.assessment.find((d) => d.id === domainId);
    if (domain?.principles[principleIndex]?.standards[standardIndex]) {
      domain.principles[principleIndex].standards[standardIndex].notes = notes;
    }
    setData(updated);
  };

  const handleFileUpload = (
    domainId: string,
    principleIndex: number,
    standardIndex: number,
    file: File | null,
  ) => {
    if (!data) return;
    const updated = { ...data };
    const domain = updated.assessment.find((d) => d.id === domainId);
    if (domain?.principles[principleIndex]?.standards[standardIndex]) {
      domain.principles[principleIndex].standards[standardIndex].evidenceFile = file;
    }
    setData(updated);
  };

  const handleUrlChange = (
    domainId: string,
    principleIndex: number,
    standardIndex: number,
    url: string,
  ) => {
    if (!data) return;
    const updated = { ...data };
    const domain = updated.assessment.find((d) => d.id === domainId);
    if (domain?.principles[principleIndex]?.standards[standardIndex]) {
      domain.principles[principleIndex].standards[standardIndex].evidenceUrl = url;
    }
    setData(updated);
  };

  // submit or update assessment
  const handleSubmit = async () => {
    if (!data) return;

    setIsSubmitting(true);
    try {
      if (assessmentMode === 'edit') {
        await updateExistingAssessment();
        addAlert({
          type: 'success',
          title: 'Assessment updated successfully',
          duration: 5000,
        });
      } else {
        await submitAssessment();
        addAlert({
          type: 'success',
          title: 'Assessment submitted successfully',
          duration: 5000,
        });
      }

      // Reset the store
      resetAssessment();
    } catch (error) {
      addAlert({
        type: 'error',
        title: `Failed to ${assessmentMode === 'edit' ? 'update' : 'submit'} assessment`,
        duration: 5000,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Get conformance
  const getConformanceForDomain = (domainId: string): number => {
    const { performance } = useGIASAssessmentStore.getState();
    if (!performance) return 0;
    const perf = performance.find((p) => p.id === domainId);
    return perf ? Math.round(perf.conformance) : 0;
  };

  const getRatingClasses = (rating: RatingType | '') => {
    if (!rating) return '';

    const classes: Record<RatingType, string> = {
      Conforms: 'bg-green-50 text-green-500 border-green-500 ring-green-500',
      'Generally Conforms': 'bg-blue-50 text-blue-500 border-blue-500 ring-emerald-500',
      'Partially Conforms': 'bg-[#FDEDC6]/80 text-[#9F651D] border-[#9F651D] ring-amber-500',
      'Does Not Conform': 'bg-red-50 text-red-600 border-red-600 ring-red-500',
      'Not Assessed': 'bg-[#F2F2F7] text-[#565E5E] border-[#565E5E] ring-gray-500',
    };

    return classes[rating];
  };

  if (isLoading) {
    return (
      <div className="flex justify-center h-64 items-center text-primary">
        <Spinner className="size-8" />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
        <div className="text-center space-y-2">
          <h3 className="text-xl font-semibold text-primary">No Active Assessment</h3>
          <p className="text-text-muted max-w-md">
            Please start a new assessment or select a previous assessment to edit from the Setup
            tab.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full space-y-12 mt-8 ">
      {/* Show assessment mode indicator */}
      {assessmentMode && (
        <div className="bg-accent border border-primary rounded-md p-4 mb-6 flex gap-3 items-center text-primary">
          {assessmentMode === 'edit' ? (
            <>
              <FileEdit className="w-5 h-5 " />
              <div>
                <h3 className="font-semibold">Editing Assessment</h3>
              </div>
            </>
          ) : (
            <>
              <FilePlus className="w-5 h-5 text-primary" />
              <div className="text-primary">
                <h3 className="font-semibold">Creating New Assessment</h3>
              </div>
            </>
          )}
        </div>
      )}

      <div className="flex justify-end items-center gap-3">
        <Button
          onClick={handleSubmit}
          disabled={isSubmitting}
          className="min-w-[160px] dark:text-white"
        >
          {isSubmitting ? (
            <>
              <Spinner className="mr-2 size-4" />
              {assessmentMode === 'edit' ? 'Updating...' : 'Submitting...'}
            </>
          ) : (
            <>{assessmentMode === 'edit' ? 'Update Assessment' : 'Submit Assessment'}</>
          )}
        </Button>
      </div>

      {data.assessment.map((domain) => {
        const isDomainI = domain.id === '1';

        return (
          <div key={domain.id} className="space-y-6">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="text-lg font-bold text-primary">
                {domain.domain}: {domain.domain_description}
              </h3>

              {/* progress */}
              {domain.id !== '1' && (
                <div className=" min-w-[200px]">
                  <Progress value={getConformanceForDomain(domain.id)} className="h-3" />
                  <div className="flex gap-5 justify-between text-sm font-medium mt-1">
                    <p className="text-text-muted">Conformance</p>
                    <p className="text-primary">{getConformanceForDomain(domain.id)}%</p>
                  </div>
                </div>
              )}
            </div>

            {/* Domain I */}
            {isDomainI ? (
              <div className="overflow-x-auto border border-border rounded-md">
                <Table>
                  <TableHeader>
                    <TableRow className="border-border-muted bg-bg-3">
                      <TableHead className="font-medium text-text-muted p-4 text-center">
                        Principle
                      </TableHead>
                      <TableHead className="font-medium text-text-muted p-4 text-center">
                        Standard No.
                      </TableHead>
                      <TableHead className="font-medium text-text-muted p-4 text-center">
                        Standard Description
                      </TableHead>
                      <TableHead className="font-medium text-text-muted p-4 text-center">
                        Artifacts
                      </TableHead>
                      <TableHead className="font-medium text-text-muted p-4 text-center">
                        Conformance Rating
                      </TableHead>
                      <TableHead className="font-medium text-text-muted p-4 text-center">
                        Notes
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow className="border-border-muted text-center">
                      <TableCell className="py-4 px-4">-</TableCell>
                      <TableCell className="py-4 px-4">-</TableCell>
                      <TableCell className="py-4 px-4 ">
                        <p className="font-medium text-text-muted">{domain.domain_description}</p>
                      </TableCell>

                      {/* Evidence */}
                      <TableCell className="py-6 px-4 min-w-[250px]">
                        <div className="space-y-2">
                          <div>
                            <input
                              type="file"
                              id={`domain1-file`}
                              className="hidden"
                              onChange={(e) =>
                                updateDomainFile(domain.id, e.target.files?.[0] || null)
                              }
                            />
                            <label
                              htmlFor={`domain1-file`}
                              className="flex items-center gap-2 px-3 py-2 text-sm border border-border-muted rounded-md cursor-pointer transition-colors hover:ring-1 hover:ring-accent text-text-subtle"
                            >
                              <Upload className="w-4 h-4" />
                              <span>Click to upload</span>
                            </label>
                            {domain.evidenceFile && (
                              <span className="text-xs block truncate max-w-[150px] mt-1">
                                {domain.evidenceFile.name}
                              </span>
                            )}
                          </div>
                          <div className="relative">
                            <Link2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-subtle" />
                            <Input
                              value={domain.evidenceUrl || ''}
                              onChange={(e) => updateDomainUrl(domain.id, e.target.value)}
                              placeholder="Enter URL"
                              className="pl-10 focus-visible:ring-1 focus-visible:ring-accent border border-border-muted placeholder:text-text-subtle"
                            />
                          </div>
                        </div>
                      </TableCell>

                      {/* Assessor Rating */}
                      <TableCell className="py-4 px-4">
                        <TableCell className="py-4 px-4">
                          <Select
                            value={domain.rating}
                            onValueChange={(val) =>
                              updateDomainRating(domain.id, val as RatingType)
                            }
                          >
                            <SelectTrigger
                              className={cn(
                                'w-[180px] mx-auto shadow-none rounded-2xl font-medium border transition-all',
                                'focus-visible:ring-2 focus-visible:ring-offset-2',
                                !domain.rating && 'border-border text-text-muted',
                                domain.rating && getRatingClasses(domain.rating),
                              )}
                            >
                              <SelectValue placeholder="Select rating" />
                            </SelectTrigger>
                            <SelectContent className="border-border bg-background">
                              {ratingOptions.map((opt) => (
                                <SelectItem key={opt} value={opt}>
                                  <span className="cursor-pointer">{opt}</span>
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </TableCell>
                      </TableCell>

                      {/* Notes */}
                      <TableCell className="py-4 px-4 min-w-[250px]">
                        <Textarea
                          placeholder="Add notes..."
                          value={domain.notes || ''}
                          onChange={(e) => updateDomainNotes(domain.id, e.target.value)}
                          className="min-h-[100px] resize-none focus-visible:ring-1 focus-visible:ring-accent border-border-muted"
                        />
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            ) : (
              /* other domains */
              <div className="space-y-8">
                {domain.principles.map((principle, pIdx) => (
                  <div
                    key={principle.principle}
                    className="overflow-x-auto border border-border rounded-md"
                  >
                    <Table>
                      <TableHeader>
                        <TableRow className="border-border-muted bg-bg-3">
                          <TableHead className="font-medium text-text-muted p-4 text-center">
                            Principle
                          </TableHead>
                          <TableHead className="font-medium text-text-muted p-4 text-center">
                            Standard No.
                          </TableHead>
                          <TableHead className="font-medium text-text-muted p-4 text-center">
                            Standard Description
                          </TableHead>
                          <TableHead className="font-medium text-text-muted p-4 text-center">
                            Evidence
                          </TableHead>
                          <TableHead className="font-medium text-text-muted p-4 text-center">
                            Assessor Rating
                          </TableHead>
                          <TableHead className="font-medium text-text-muted p-4 text-center">
                            Notes
                          </TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {principle.standards.map((standard, sIdx) => (
                          <TableRow key={sIdx} className="border-border-muted text-center">
                            {/* Principle for each row */}
                            <TableCell className="py-4 px-4 font-bold w-24 text-text-muted">
                              {principle.principle}
                            </TableCell>

                            {/* Standard No. */}
                            <TableCell className="py-4 px-4 font-medium text-text-muted">
                              {standard.standard}
                            </TableCell>

                            {/* Standard Description */}
                            <TableCell className="py-4 px-4">
                              {sIdx === 0 ? (
                                <div className="space-y-2 max-w-[300px]">
                                  <p className="font-semibold text-text-muted">
                                    {principle.principle_description}
                                  </p>
                                  <p className="text-text-muted break-words whitespace-normal">
                                    {standard.standard_description}
                                  </p>
                                </div>
                              ) : (
                                <p className="text-text-muted">{standard.standard_description}</p>
                              )}
                            </TableCell>

                            {/* Evidence */}
                            <TableCell className="py-6 px-4 min-w-[250px]">
                              <div className="space-y-2">
                                <div>
                                  <input
                                    type="file"
                                    id={`file-${domain.id}-${pIdx}-${sIdx}`}
                                    className="hidden"
                                    onChange={(e) =>
                                      handleFileUpload(
                                        domain.id,
                                        pIdx,
                                        sIdx,
                                        e.target.files?.[0] || null,
                                      )
                                    }
                                  />
                                  <label
                                    htmlFor={`file-${domain.id}-${pIdx}-${sIdx}`}
                                    className="flex items-center gap-2 px-3 py-2 text-sm border border-border-muted rounded-md cursor-pointer transition-colors hover:ring-1 hover:ring-accent text-text-subtle"
                                  >
                                    <Upload className="w-4 h-4" />
                                    <span>Click to upload</span>
                                  </label>
                                  {standard.evidenceFile && (
                                    <span className="text-xs block truncate max-w-[150px] mt-1">
                                      {standard.evidenceFile.name}
                                    </span>
                                  )}
                                </div>
                                <div className="relative">
                                  <Link2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-subtle" />
                                  <Input
                                    value={standard.evidenceUrl || ''}
                                    onChange={(e) =>
                                      handleUrlChange(domain.id, pIdx, sIdx, e.target.value)
                                    }
                                    placeholder="Enter URL"
                                    className="pl-10 focus-visible:ring-1 focus-visible:ring-accent border border-border-muted placeholder:text-text-subtle"
                                  />
                                </div>
                              </div>
                            </TableCell>

                            {/* Assessor Rating */}
                            <TableCell className="py-4 px-4">
                              <TableCell className="py-4 px-4">
                                <Select
                                  value={standard.rating}
                                  onValueChange={(val) =>
                                    updateStandardRating(domain.id, pIdx, sIdx, val as RatingType)
                                  }
                                >
                                  <SelectTrigger
                                    className={cn(
                                      'w-[180px] mx-auto shadow-none rounded-2xl border font-medium transition-all',
                                      'focus-visible:ring-2 focus-visible:ring-offset-2',
                                      !standard.rating && 'border-border text-text-muted',
                                      standard.rating && getRatingClasses(standard.rating),
                                    )}
                                  >
                                    <SelectValue placeholder="Select rating" />
                                  </SelectTrigger>
                                  <SelectContent className="border-border bg-background">
                                    {ratingOptions.map((opt) => (
                                      <SelectItem key={opt} value={opt} className="cursor-pointer">
                                        <span>{opt}</span>
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </TableCell>
                            </TableCell>

                            {/* Notes */}
                            <TableCell className="py-4 px-4 min-w-[250px]">
                              <Textarea
                                placeholder="Add notes..."
                                value={standard.notes || ''}
                                onChange={(e) =>
                                  updateStandardNotes(domain.id, pIdx, sIdx, e.target.value)
                                }
                                className="min-h-[100px] resize-none focus-visible:ring-1 focus-visible:ring-accent border-border-muted"
                              />
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}

      {/* submit */}
      <div className="flex gap-3 justify-end">
        <Button
          variant="outline"
          onClick={clearAssessment}
          disabled={isSubmitting}
          className="border-primary text-primary hover:text-primary"
        >
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          disabled={isSubmitting}
          className="min-w-[160px] dark:text-white"
        >
          {isSubmitting ? (
            <>
              <Spinner className="mr-2 size-4" />
              {assessmentMode === 'edit' ? 'Updating...' : 'Submitting...'}
            </>
          ) : (
            <>{assessmentMode === 'edit' ? 'Update Assessment' : 'Submit Assessment'}</>
          )}
        </Button>
      </div>
    </div>
  );
}
