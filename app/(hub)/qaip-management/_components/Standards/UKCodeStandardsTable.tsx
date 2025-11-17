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
import useUKCodeStore, { type RatingType } from '@/store/qaip/uk-code-store';
import { FileEdit, FilePlus, Link2, Upload, X } from 'lucide-react';

const ratingColors: Record<RatingType, string> = {
  Conforms: 'bg-green-50 text-green-500 border-green-500',
  'Generally Conforms': 'bg-blue-50 text-blue-500 border-blue-500',
  'Partially Conforms': 'bg-[#FDEDC6]/80 text-[#9F651D] border-[#9F651D]',
  'Does Not Conform': 'bg-red-50 text-red-600 border-red-600',
  'Not Assessed': 'bg-[#F2F2F7] text-[#565E5E] border-[#565E5E]',
};

const ratingOptions: RatingType[] = [
  'Conforms',
  'Generally Conforms',
  'Partially Conforms',
  'Does Not Conform',
  'Not Assessed',
];

function UKCodeStandardsTable() {
  const { addAlert } = useAlert();
  const {
    currentAssessment,
    assessmentMode,
    editingAssessmentId,
    isLoadingFramework,
    isSubmitting,
    updatePrinciple,
    submitAssessment,
    clearAssessment,
    performanceData,
  } = useUKCodeStore();

  const handleFileUpload = (outcomeId: string, principleIndex: number, file: File | null) => {
    updatePrinciple(outcomeId, principleIndex, 'evidenceFile', file);
  };

  const handleUrlChange = (outcomeId: string, principleIndex: number, url: string) => {
    updatePrinciple(outcomeId, principleIndex, 'evidenceUrl', url);
  };

  const handleNotesChange = (outcomeId: string, principleIndex: number, notes: string) => {
    updatePrinciple(outcomeId, principleIndex, 'notes', notes);
  };

  const handleRatingChange = (outcomeId: string, principleIndex: number, rating: RatingType) => {
    updatePrinciple(outcomeId, principleIndex, 'rating', rating);
  };

  const handleSubmit = async () => {
    try {
      await submitAssessment();
      addAlert({
        title: 'Success',
        description: `Assessment ${assessmentMode === 'edit' ? 'updated' : 'submitted'} successfully!`,
        type: 'success',
        duration: 3000,
      });
    } catch (error) {
      addAlert({
        title: 'Error',
        description: `Failed to ${assessmentMode === 'edit' ? 'update' : 'submit'} assessment. Please try again.`,
        type: 'error',
        duration: 3000,
      });
    }
  };

  //get conformance for an outcome
  const getOutcomeConformance = (outcomeId: string): number => {
    if (!performanceData || !Array.isArray(performanceData)) {
      console.log('No performance data available');
      return 0;
    }

    const performance = performanceData.find((p: any) => p.id === outcomeId);
    console.log('Found performance:', performance);

    return performance?.conformance || 0;
  };

  if (isLoadingFramework) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Spinner />
      </div>
    );
  }

  if (!currentAssessment || !assessmentMode) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
        <div className="text-center space-y-2">
          <h3 className="text-xl font-semibold text-text-primary">No Active Assessment</h3>
          <p className="text-text-muted max-w-md">
            Please start a new assessment or select a previous assessment to edit from the Setup
            tab.
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={() => window.location.reload()}>
            Back to Setup
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full space-y-8 mt-8">
      {/* Assessment Mode */}
      <div
        className={`rounded-lg p-4 border-2 ${
          assessmentMode === 'edit' ? 'bg-accent border-primary' : 'bg-accent border-primary'
        }`}
      >
        <div className="flex items-center gap-3 text-primary">
          {assessmentMode === 'edit' ? (
            <>
              <FileEdit className="w-5 h-5 " />
              <div>
                <h3 className="font-semibold">Editing Assessment</h3>
                <p className="text-sm">{currentAssessment.metadata.title}</p>
              </div>
            </>
          ) : (
            <>
              <FilePlus className="w-5 h-5 text-primary" />
              <div className="text-primary">
                <h3 className="font-semibold">Creating New Assessment</h3>
                <p className="text-sm text-primary">{currentAssessment.metadata.title}</p>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Header with Submit Button */}
      <div className="flex justify-end items-center gap-3">
        <Button onClick={handleSubmit} disabled={isSubmitting} className="dark:text-white">
          {isSubmitting ? (
            <>
              <Spinner className="mr-2 h-4 w-4" />
              {assessmentMode === 'edit' ? 'Updating...' : 'Submitting...'}
            </>
          ) : (
            `${assessmentMode === 'edit' ? 'Update' : 'Submit'} Assessment`
          )}
        </Button>
      </div>

      {currentAssessment.assessment.map((outcome) => {
        const conformance = getOutcomeConformance(outcome.id);

        return (
          <div key={outcome.id} className="overflow-hidden">
            <div className="mb-5">
              <div className="flex items-center justify-between gap-6">
                {/*  Outcome title */}
                <h3 className="text-lg font-bold text-primary flex-shrink-0">
                  {outcome.outcome} - {outcome.outcome_description}
                </h3>

                {/* Progress bar */}
                <div className="flex items-center gap-3 min-w-[200px] max-w-[300px] flex-1">
                  <div className="flex-1 h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary transition-all duration-500 ease-out"
                      style={{ width: `${conformance}%` }}
                    />
                  </div>
                  <span className="text-sm font-semibold text-text-muted min-w-[45px] text-right">
                    {conformance.toFixed(0)}%
                  </span>
                </div>
              </div>
            </div>

            {/* Outcome Table */}
            <div className="overflow-x-auto border border-border rounded-md">
              <Table>
                <TableHeader className="bg-bg-3 text-text-muted">
                  <TableRow className="border-border text-text-muted">
                    <TableHead className="font-medium text-text-muted w-[80px] p-4">Code</TableHead>
                    <TableHead className="font-medium text-text-muted min-w-[200px] p-4 text-center">
                      Standard
                    </TableHead>
                    <TableHead className="font-medium text-text-muted min-w-[200px] p-4 text-center">
                      Evidence
                    </TableHead>
                    <TableHead className="font-medium text-text-muted w-[150px] p-4 text-center">
                      Rating
                    </TableHead>
                    <TableHead className="font-medium text-text-muted min-w-[200px] p-4 text-center">
                      Notes
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {outcome.principles.map((principle, principleIndex) => (
                    <TableRow
                      key={`${outcome.id}-${principle.principle}`}
                      className="hover:bg-bg-3 border-border"
                    >
                      {/* Code */}
                      <TableCell className="font-medium py-4 px-4 text-text-muted">
                        {principle.principle}
                      </TableCell>

                      {/* Standard */}
                      <TableCell className="py-4 px-4">
                        <div className="space-y-1 min-w-[200px] max-w-[450px] whitespace-normal break-words text-center text-text-muted">
                          <p className="text-sm">{principle.topic}</p>
                        </div>
                      </TableCell>

                      {/* Evidence */}
                      <TableCell className="align-top py-6 min-w-[300px]">
                        <div className="space-y-2 px-4">
                          {/* Show existing evidence files from backend */}
                          {principle.evidence && principle.evidence.length > 0 && (
                            <div className="mb-3 p-2 bg-blue-50 dark:bg-blue-900/20 rounded-md border border-blue-200 dark:border-blue-800">
                              <p className="text-xs font-semibold text-blue-900 dark:text-blue-300 mb-2">
                                Existing Evidence:
                              </p>
                              <div className="space-y-1">
                                {principle.evidence.map((file: any, idx: number) => (
                                  <div
                                    key={idx}
                                    className="flex items-center gap-2 text-xs text-blue-700 dark:text-blue-400"
                                  >
                                    <span className="truncate max-w-[200px]">
                                      📎 {file.file_name || `Evidence ${idx + 1}`}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          <div className="w-full">
                            <div className="gap-2 w-full text-text-subtle">
                              <input
                                type="file"
                                id={`file-${outcome.id}-${principleIndex}`}
                                className="hidden"
                                onChange={(e) =>
                                  handleFileUpload(
                                    outcome.id,
                                    principleIndex,
                                    e.target.files?.[0] || null,
                                  )
                                }
                              />
                              <label
                                htmlFor={`file-${outcome.id}-${principleIndex}`}
                                className="flex items-center gap-2 px-3 py-2 text-sm border border-border-subtle rounded-md cursor-pointer transition-colors hover:ring-1 hover:ring-accent text-text-subtle"
                              >
                                <Upload className="w-4 h-4" />
                                <span>Click to upload evidence</span>
                              </label>
                              {principle.evidenceFile && (
                                <div className="flex items-center gap-2 mt-2">
                                  <span className="text-xs truncate max-w-[200px]">
                                    {principle.evidenceFile.name}
                                  </span>
                                  <button
                                    onClick={() =>
                                      handleFileUpload(outcome.id, principleIndex, null)
                                    }
                                    className="text-red-500 hover:text-red-700"
                                  >
                                    <X className="w-4 h-4" />
                                  </button>
                                </div>
                              )}
                            </div>
                          </div>

                          <div className="relative">
                            <Link2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-subtle" />
                            <Input
                              value={principle.evidenceUrl || ''}
                              onChange={(e) =>
                                handleUrlChange(outcome.id, principleIndex, e.target.value)
                              }
                              placeholder="Enter URL"
                              className="pl-10 focus-visible:ring-1 focus-visible:ring-accent border border-border-subtle placeholder:text-text-subtle"
                            />
                          </div>
                        </div>
                      </TableCell>

                      {/* Rating */}
                      <TableCell className="text-center align-middle py-4">
                        <div className="flex items-center justify-center min-w-[150px]">
                          <Select
                            value={principle.rating}
                            onValueChange={(value: RatingType) =>
                              handleRatingChange(outcome.id, principleIndex, value)
                            }
                          >
                            <SelectTrigger
                              className={`w-[200px] rounded-2xl ${
                                principle.rating
                                  ? ratingColors[principle.rating as RatingType]
                                  : 'bg-gray-50 text-gray-500 border-gray-300'
                              }`}
                            >
                              <SelectValue placeholder="Select rating" />
                            </SelectTrigger>
                            <SelectContent className="bg-background">
                              {ratingOptions.map((rating) => (
                                <SelectItem key={rating} value={rating} className={` my-1`}>
                                  {rating}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </TableCell>

                      {/* Notes */}
                      <TableCell className="align-top py-4 px-4">
                        <Textarea
                          value={principle.notes}
                          onChange={(e) =>
                            handleNotesChange(outcome.id, principleIndex, e.target.value)
                          }
                          placeholder="Add notes..."
                          className="min-h-[100px] min-w-[270px] resize-none focus-visible:ring-1 focus-visible:ring-accent border-border-muted"
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        );
      })}

      {/* Bottom Submit Button */}
      <div className="flex justify-end gap-3 pt-6 border-t border-border">
        <Button
          variant="outline"
          onClick={clearAssessment}
          disabled={isSubmitting}
          className="border-primary text-primary hover:text-primary"
        >
          Cancel
        </Button>
        <Button onClick={handleSubmit} disabled={isSubmitting} className="dark:text-white">
          {isSubmitting ? (
            <>
              <Spinner className="mr-2 h-4 w-4" />
              {assessmentMode === 'edit' ? 'Updating...' : 'Submitting...'}
            </>
          ) : (
            `${assessmentMode === 'edit' ? 'Update' : 'Submit'} Assessment`
          )}
        </Button>
      </div>
    </div>
  );
}

export default UKCodeStandardsTable;
