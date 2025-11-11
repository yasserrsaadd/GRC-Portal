'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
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
import Requests from '@/lib/api';
import { AssessmentData, RatingType } from '@/lib/types/qaip.types';
import { Link2, Upload } from 'lucide-react';
import { useEffect, useState } from 'react';

const ratingOptions: RatingType[] = [
  'Conforms',
  'Generally Conforms',
  'Partially Conforms',
  'Does Not Conform',
  'Not Assessed',
];

export default function GIASStandardsTable() {
  const { addAlert } = useAlert();
  const [data, setData] = useState<AssessmentData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // fetch data
  const fetchGIASFramework = async () => {
    setIsLoading(true);
    try {
      const res = await Requests.QaManagement.getGIASFramework();

      const initialized: AssessmentData = {
        ...res,
        assessment: res.assessment.map((domain: any) => ({
          ...domain,
          rating: domain.rating || '',
          notes: domain.notes || '',
          evidenceFile: null,
          evidenceUrl: '',
          principles: (domain.principles || []).map((principle: any) => ({
            ...principle,
            standards: (principle.standards || []).map((std: any) => ({
              ...std,
              notes: std.notes || '',
              rating: std.rating || '',
              evidence: std.evidence || [],
              evidenceFile: null,
              evidenceUrl: '',
            })),
          })),
        })),
      };

      setData(initialized);
    } catch (error) {
      addAlert({
        type: 'error',
        title: 'Error fetching GIAS assessment data',
        duration: 5000,
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchGIASFramework();
  }, []);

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

  // submit assessmet
  const handleSubmit = async () => {
    if (!data) return;

    setIsSubmitting(true);
    try {
      const payload = {
        metadata: data.metadata,
        assessment: data.assessment.map((domain) => {
          const { principles, evidenceFile, evidenceUrl, ...rest } = domain;
          return {
            ...rest,
            principles: principles.map((principle) => ({
              principle: principle.principle,
              principle_description: principle.principle_description,
              principle_assessment: principle.principle_assessment,
              standards: principle.standards.map((std) => ({
                standard: std.standard,
                standard_description: std.standard_description,
                rating: std.rating || '',
                notes: std.notes || '',
                evidence: [],
              })),
            })),
          };
        }),
      };

      await Requests.QaManagement.submitAssessment(payload);
      addAlert({
        type: 'success',
        title: 'Assessment submitted successfully',
        duration: 5000,
      });

      // rest
      setData((prev) =>
        prev
          ? {
              ...prev,
              assessment: prev.assessment.map((domain) => ({
                ...domain,
                rating: '',
                notes: '',
                evidenceFile: null,
                evidenceUrl: '',
                principles: domain.principles.map((principle) => ({
                  ...principle,
                  standards: principle.standards.map((std) => ({
                    ...std,
                    rating: '',
                    notes: '',
                    evidenceFile: null,
                    evidenceUrl: '',
                  })),
                })),
              })),
            }
          : null,
      );
    } catch (error) {
      addAlert({
        type: 'error',
        title: 'Failed to submit assessment',
        duration: 5000,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center h-64 items-center text-primary">
        <Spinner className="size-8" />
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="w-full space-y-12 mt-8">
      {data.assessment.map((domain) => {
        const isDomainI = domain.id === '1';

        return (
          <div key={domain.id} className="space-y-6">
            {/* Domain Title */}
            <div className="mb-5 text-primary">
              <h3 className="text-lg font-bold">
                {domain.domain}: {domain.domain_description}
              </h3>
            </div>

            {/* === Domain I: Single Row */}
            {isDomainI ? (
              <div className="overflow-x-auto border border-border rounded-md">
                <Table>
                  <TableHeader>
                    <TableRow className="border-border-muted bg-bg-3">
                      <TableHead className="font-medium text-text-muted p-4">Principle</TableHead>
                      <TableHead className="font-medium text-text-muted p-4">
                        Standard No.
                      </TableHead>
                      <TableHead className="font-medium text-text-muted p-4">
                        Standard Description
                      </TableHead>
                      <TableHead className="font-medium text-text-muted p-4">Evidence</TableHead>
                      <TableHead className="font-medium text-text-muted p-4">
                        Assessor Rating
                      </TableHead>
                      <TableHead className="font-medium text-text-muted p-4">Notes</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow className="border-border-muted">
                      <TableCell className="py-4 px-4">-</TableCell>
                      <TableCell className="py-4 px-4">-</TableCell>
                      <TableCell className="py-4 px-4">
                        <p className="font-medium">{domain.domain_description}</p>
                      </TableCell>

                      {/* Evidence */}
                      <TableCell className="py-6 px-4 min-w-[300px]">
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
                              className="pl-10 focus-visible:ring-1 focus-visible:ring-accent border border-border-muted"
                            />
                          </div>
                        </div>
                      </TableCell>

                      {/* Assessor Rating */}
                      <TableCell className="py-4 px-4">
                        <Select
                          value={domain.rating}
                          onValueChange={(val) => updateDomainRating(domain.id, val as RatingType)}
                        >
                          <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Select rating" />
                          </SelectTrigger>
                          <SelectContent>
                            {ratingOptions.map((opt) => (
                              <SelectItem key={opt} value={opt}>
                                {opt}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </TableCell>

                      {/* Notes */}
                      <TableCell className="py-4 px-4">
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
                          <TableHead className="font-medium text-text-muted p-4">
                            Principle
                          </TableHead>
                          <TableHead className="font-medium text-text-muted p-4">
                            Standard No.
                          </TableHead>
                          <TableHead className="font-medium text-text-muted p-4">
                            Standard Description
                          </TableHead>
                          <TableHead className="font-medium text-text-muted p-4">
                            Evidence
                          </TableHead>
                          <TableHead className="font-medium text-text-muted p-4">
                            Assessor Rating
                          </TableHead>
                          <TableHead className="font-medium text-text-muted p-4">Notes</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {principle.standards.map((standard, sIdx) => (
                          <TableRow key={sIdx} className="border-border-muted">
                            {/* Principle for each row */}
                            <TableCell className="py-4 px-4 font-bold text-primary w-24">
                              {principle.principle}
                            </TableCell>

                            {/* Standard No. */}
                            <TableCell className="py-4 px-4 font-medium">
                              {standard.standard}
                            </TableCell>

                            {/* Standard Description */}
                            <TableCell className="py-4 px-4">
                              {sIdx === 0 ? (
                                <div className="space-y-2">
                                  <p className="font-semibold text-primary">
                                    {principle.principle_description}
                                  </p>
                                  <p className="font-medium">{standard.standard_description}</p>
                                </div>
                              ) : (
                                <p className="font-medium">{standard.standard_description}</p>
                              )}
                            </TableCell>

                            {/* Evidence */}
                            <TableCell className="py-6 px-4 min-w-[300px]">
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
                                    className="pl-10 focus-visible:ring-1 focus-visible:ring-accent border border-border-muted"
                                  />
                                </div>
                              </div>
                            </TableCell>

                            {/* Assessor Rating */}
                            <TableCell className="py-4 px-4">
                              <Select
                                value={standard.rating}
                                onValueChange={(val) =>
                                  updateStandardRating(domain.id, pIdx, sIdx, val as RatingType)
                                }
                              >
                                <SelectTrigger className="w-[180px]">
                                  <SelectValue placeholder="Select rating" />
                                </SelectTrigger>
                                <SelectContent>
                                  {ratingOptions.map((opt) => (
                                    <SelectItem key={opt} value={opt}>
                                      {opt}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </TableCell>

                            {/* Notes */}
                            <TableCell className="py-4 px-4">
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
      <div className="flex justify-end mt-12">
        <Button onClick={handleSubmit} disabled={isSubmitting} className="min-w-[160px]">
          {isSubmitting ? (
            <>
              <Spinner className="mr-2 size-4" />
              Submitting...
            </>
          ) : (
            'Submit Assessment'
          )}
        </Button>
      </div>
    </div>
  );
}
