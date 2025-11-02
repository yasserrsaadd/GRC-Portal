"use client";

import { Button } from "@/components/ui/button";
import { memo, useId, useMemo } from "react";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";

type LinkWorkingPaperDialogProps = {
  open: boolean;
  onOpenChange: (v: boolean) => void;
};

const LinkWorkingPaperDialog = memo(function LinkWorkingPaperDialog({
  open,
  onOpenChange,
}: LinkWorkingPaperDialogProps) {
  const id = useId();

  const confidenceLevels = useMemo(() => ["90%", "95%", "97%", "99%"] as const, []);
  const previewValues = useMemo(
    () => ({
      calcResult: 79,
      baseN: 84,
      edr: "2.0%",
      z: "1.96",
      precision: "3.0%",
      floor: "No",
      finiteAdj: 79,
      rationale:
        "Inputs: N=1200, CL=95%, TDR=5%, EDR=2% — Calculated=79 (Z=1.96, adj=79, floor=No).",
      autoRef: "FW-007",
    }),
    []
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>

      <DialogContent className="!w-[1000px] !max-w-[98vw] p-0 bg-white max-h-[90vh] overflow-hidden flex flex-col">

        <DialogHeader className="px-6 pt-6">
          <DialogTitle className="text-left">
            Working Paper FW-007
            <span className="ml-2 text-sm font-normal text-muted-foreground">
              • Stage: Fieldwork
            </span>
            <div className="mt-1 text-xs text-muted-foreground">
              GIAS-aligned • Traceable • Reviewable
            </div>
          </DialogTitle>
        </DialogHeader>

        <div
          className="grow overflow-y-auto overscroll-contain px-6 pb-6"
          style={{ scrollbarGutter: "stable" }}
        >
          {/* Title */}
          <div className="space-y-2">
            <Label htmlFor={`${id}-title`}>Title</Label>
            <Input id={`${id}-title`} placeholder="Access Control Review" />
          </div>

          {/* Objective / Finding */}
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label>Objective / Control (required)</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Link to objective or control" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="obj1">Objective 1</SelectItem>
                  <SelectItem value="obj2">Objective 2</SelectItem>
                  <SelectItem value="ctrl1">Control A</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Finding (optional)</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Attach to finding (optional)" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">None</SelectItem>
                  <SelectItem value="finding1">Finding FW-001</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Evidence Description / Notes */}
          <div className="mt-4 space-y-2">
            <Label htmlFor={`${id}-notes`}>Evidence Description / Notes</Label>
            <Textarea
              id={`${id}-notes`}
              rows={3}
              placeholder="Briefly describe what this working paper evidences and how it supports the objective/control."
            />
          </div>

          {/* Evidence Uploads */}
          <div className="mt-4 space-y-2">
            <Label>Evidence Uploads</Label>
            <div className="flex h-28 w-full items-center justify-center rounded-md border border-dashed text-center">
              <div className="text-xs text-muted-foreground">
                <div className="mb-1 text-2xl">📎</div>
                <div>Drag &amp; drop files here or</div>
                <button
                  type="button"
                  className="underline underline-offset-2 hover:text-foreground"
                >
                  Choose files
                </button>
              </div>
            </div>
          </div>

          {/* Sampling Helper */}
          <div className="mt-6 rounded-md border">
            <div className="flex items-center justify-between px-4 py-3">
              <div className="font-medium">Sampling Helper</div>
              <button
                type="button"
                aria-label="toggle"
                className="rounded p-1 text-muted-foreground hover:bg-muted"
              >
                ▾
              </button>
            </div>
            <Separator />
            <div className="grid gap-6 px-4 py-4 md:grid-cols-2">
              {/* Left */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor={`${id}-pop`}>Population Size (N)</Label>
                  <Input id={`${id}-pop`} placeholder="1200" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor={`${id}-tdr`}>Tolerable Deviation Rate (TDR%)</Label>
                  <Input id={`${id}-tdr`} placeholder="5" />
                </div>
              </div>

              {/* Right */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Confidence Level</Label>
                  <Select defaultValue="95%">
                    <SelectTrigger>
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      {confidenceLevels.map((c) => (
                        <SelectItem key={c} value={c}>
                          {c}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor={`${id}-edr`}>Expected Deviation Rate (EDR%)</Label>
                  <Input id={`${id}-edr`} placeholder="2" />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 px-4 pb-4">
              <Button type="button" variant="secondary">
                Calculate Size
              </Button>
              <Button type="button" variant="default">
                Apply to WP
              </Button>
            </div>
          </div>

          {/* Added section (preview/result) */}
          <div className="mt-6 rounded-md border">
            <div className="m-3 rounded-md border bg-emerald-50/60 p-4 text-sm text-emerald-900">
              <div className="font-medium">Result: {previewValues.calcResult} samples</div>
              <div className="mt-2 grid gap-x-6 gap-y-1 md:grid-cols-2">
                <div>Base n (unadjusted): {previewValues.baseN}</div>
                <div>Z used: {previewValues.z}</div>
                <div>EDR (P): {previewValues.edr}</div>
                <div>Precision (TDR-EDR): {previewValues.precision}</div>
                <div>Finite population adj.: {previewValues.finiteAdj}</div>
                <div>Minimum floor applied: {previewValues.floor}</div>
              </div>
              <div className="mt-2 text-xs">
                A calculation note will be added to the working paper for traceability.
              </div>
            </div>

            <div className="px-4 pb-4">
              <div className="space-y-2">
                <Label htmlFor={`${id}-calcsize`}>Calculated Sample Size</Label>
                <Input id={`${id}-calcsize`} defaultValue={previewValues.calcResult} />
              </div>

              <div className="mt-4 space-y-2">
                <Label htmlFor={`${id}-rationale`}>Sampling Rationale (auto)</Label>
                <Textarea
                  id={`${id}-rationale`}
                  rows={3}
                  readOnly
                  className="text-muted-foreground"
                  value={previewValues.rationale}
                />
              </div>

              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor={`${id}-preparedby`}>Prepared By</Label>
                  <Input id={`${id}-preparedby`} placeholder="j.senior@auditco" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor={`${id}-prepareddate`}>Prepared Date</Label>
                  <Input id={`${id}-prepareddate`} type="date" />
                </div>
              </div>

              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Reviewer</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select Reviewer" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="rev1">Reviewer A</SelectItem>
                      <SelectItem value="rev2">Reviewer B</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor={`${id}-reviewdate`}>Date</Label>
                  <Input id={`${id}-reviewdate`} type="date" />
                </div>
              </div>

              <div className="mt-4 space-y-2">
                <Label htmlFor={`${id}-reviewnotes`}>Reviewer Notes</Label>
                <Textarea
                  id={`${id}-reviewnotes`}
                  rows={3}
                  placeholder="(Optional) Reviewer sign-off comments"
                />
              </div>
            </div>

            <Separator />

            <div className="flex flex-col gap-3 px-4 py-3 md:flex-row md:items-center md:justify-between">
              <div className="text-xs text-muted-foreground">
                Auto-ref: {previewValues.autoRef} • All changes saved locally in this preview
              </div>
              <div className="flex items-center gap-2">
                <Button type="button" variant="outline">
                  Cancel
                </Button>
                <Button type="button" variant="secondary">
                  Save
                </Button>
                <Button type="button">Submit for Review</Button>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
});

export default LinkWorkingPaperDialog;
