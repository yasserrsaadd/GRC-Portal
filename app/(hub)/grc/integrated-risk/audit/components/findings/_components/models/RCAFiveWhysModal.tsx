"use client";

import { AnimatePresence, motion } from "framer-motion";
import { memo, useCallback, useEffect, useState } from "react";
import { FiLink, FiPlus } from "react-icons/fi";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";

import { RCAHeader } from "./RCAFiveWhy/RCAHeader";
import { TagInput } from "./RCAFiveWhy/TagInput";
import { WhyCard } from "./RCAFiveWhy/WhyCard";
import {
  MAX_WHYS,
  RCAFormState,
  ViewMode,
  WhyItem,
  createUid,
  initialRCAState,
} from "./RCAFiveWhy/types";

type ModalProps = {
  open: boolean;
  onOpenChange: (next: boolean) => void;
};

const RCAFiveWhysModalComponent = ({ open, onOpenChange }: ModalProps) => {
  const [successState, setSuccessState] = useState<RCAFormState>(initialRCAState);
  const [issueState, setIssueState] = useState<RCAFormState>(initialRCAState);
  const [mode, setMode] = useState<ViewMode>("success");

  const createEmptyWhy = useCallback(
    (): WhyItem => ({
      id: createUid(),
      answer: "",
      category: "Process",
      evidenceRefs: [],
      notes: "",
    }),
    []
  );

  // Initialise first why per mode when modal opens
  useEffect(() => {
    if (open && mode === "success" && successState.whys.length === 0) {
      setSuccessState((s) => ({ ...s, whys: [createEmptyWhy()] }));
    }
  }, [open, mode, successState.whys.length, createEmptyWhy]);

  useEffect(() => {
    if (open && mode === "issue" && issueState.whys.length === 0) {
      setIssueState((s) => ({ ...s, whys: [createEmptyWhy()] }));
    }
  }, [open, mode, issueState.whys.length, createEmptyWhy]);

  // Reset state when closed
  useEffect(() => {
    if (!open) {
      setSuccessState(initialRCAState);
      setIssueState(initialRCAState);
    }
  }, [open]);

  const current = mode === "success" ? successState : issueState;
  const setCurrent = mode === "success" ? setSuccessState : setIssueState;
  const isSuccess = mode === "success";
  const isIssue = mode === "issue";

  const canAddWhy = current.whys.length < MAX_WHYS;

  const addWhy = useCallback(() => {
    if (!canAddWhy) return;
    setCurrent((s) => ({ ...s, whys: [...s.whys, createEmptyWhy()] }));
  }, [canAddWhy, setCurrent, createEmptyWhy]);

  const toggleWhy = useCallback(
    (id: string) => {
      setCurrent((s) => ({
        ...s,
        whys: s.whys.map((w) =>
          w.id === id ? { ...w, collapsed: !w.collapsed } : w
        ),
      }));
    },
    [setCurrent]
  );

  const updateWhy = useCallback(
    (id: string, patch: Partial<WhyItem>) => {
      setCurrent((s) => ({
        ...s,
        whys: s.whys.map((w) => (w.id === id ? { ...w, ...patch } : w)),
      }));
    },
    [setCurrent]
  );

  const removeWhy = useCallback(
    (id: string) => {
      setCurrent((s) => {
        if (s.whys.length <= 1) return s;
        return { ...s, whys: s.whys.filter((w) => w.id !== id) };
      });
    },
    [setCurrent]
  );

  const handleIssueClick = useCallback(() => setMode("issue"), []);
  const handleSuccessClick = useCallback(() => setMode("success"), []);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="!w-[1000px] !max-w-[98vw] p-0 bg-bg-1 overflow-hidden">
        <div className="flex max-h-[85vh] h-[85vh] flex-col">
          {/* HEADER */}
          <RCAHeader
            isIssue={isIssue}
            isSuccess={isSuccess}
            onClickIssue={handleIssueClick}
            onClickSuccess={handleSuccessClick}
          />

          <Separator />

          {/* BODY */}
          <div className="flex-1 overflow-y-auto px-5 py-4">
            <div className="space-y-4">
              {/* CCG triad */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div className="space-y-1.5">
                  <Label>Criteria (what should exist)</Label>
                  <Textarea
                    rows={4}
                    placeholder="e.g., Policy AC-12 requires access removal in 24h"
                    value={current.criteria}
                    onChange={(e) =>
                      setCurrent((s) => ({ ...s, criteria: e.target.value }))
                    }
                  />
                </div>

                <div className="space-y-1.5">
                  <Label>
                    {isIssue ? "Condition (what exists)" : "Outcome (what succeeded)"}
                  </Label>
                  <Textarea
                    rows={4}
                    placeholder={
                      isIssue
                        ? "e.g., 5 of 25 leaver accounts remained active beyond 10 days after termination"
                        : "e.g., 95% of leavers deprovisioned within 24h for last 3 months"
                    }
                    value={current.condition}
                    onChange={(e) =>
                      setCurrent((s) => ({ ...s, condition: e.target.value }))
                    }
                  />
                </div>

                <div className="space-y-1.5">
                  <Label>
                    {isIssue ? "Impact / Effect" : "Benefit / Positive Effect"}
                  </Label>
                  <Textarea
                    rows={4}
                    placeholder={
                      isIssue
                        ? "e.g., Unauthorized access risk; potential data exposure or non-compliance."
                        : "e.g., Reduced security risk, audit readiness improved, avoided fines."
                    }
                    value={current.impact}
                    onChange={(e) =>
                      setCurrent((s) => ({ ...s, impact: e.target.value }))
                    }
                  />
                </div>
              </div>

              {/* Evidence Index */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <FiLink className="h-4 w-4" />
                  <span>Evidence Index (Workpaper IDs)</span>
                </div>
                <TagInput
                  value={current.evidenceIndex}
                  onChange={(tags) =>
                    setCurrent((s) => ({ ...s, evidenceIndex: tags }))
                  }
                  placeholder="Type WP-23, LOG-17, ... then press Enter"
                />
              </div>

              {/* 5 Whys header */}
              <div className="flex items-center justify-between">
                <div className="text-sm font-semibold">5 Whys</div>
                <div className="flex items-center gap-2 text-xs text-text-muted">
                  <span>Up to {MAX_WHYS}</span>
                  <Button
                    size="sm"
                    variant="secondary"
                    className="gap-1"
                    onClick={addWhy}
                    disabled={!canAddWhy}
                  >
                    <FiPlus className="h-4 w-4" /> Add Why
                  </Button>
                </div>
              </div>

              {/* 5 Whys list */}
              <div className="space-y-3">
                <AnimatePresence initial={false}>
                  {current.whys.map((w, i) => (
                    <motion.div
                      key={w.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.15 }}
                    >
                      <WhyCard
                        index={i}
                        item={w}
                        onToggle={() => toggleWhy(w.id)}
                        onRemove={() => removeWhy(w.id)}
                        onChange={(patch) => updateWhy(w.id, patch)}
                      />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Cause Statement */}
              <div className="space-y-1.5">
                <Label>
                  {isIssue ? "Issue Cause Statement *" : "Success Cause Statement *"}
                </Label>
                <Input
                  placeholder={
                    isIssue
                      ? "Because [mechanism], [control/process] failed under [conditions]"
                      : "Because [enabler/mechanism], [control/process] performed under [conditions]"
                  }
                  value={current.successStatement}
                  onChange={(e) =>
                    setCurrent((s) => ({
                      ...s,
                      successStatement: e.target.value,
                    }))
                  }
                />
              </div>
            </div>
          </div>

          <Separator />

          {/* Actions */}
          <div className="sticky bottom-0 z-10 flex items-center justify-end gap-2 bg-bg-1 px-5 py-3">
            <Button variant="ghost" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button onClick={() => onOpenChange(false)}>Save</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export const RCAFiveWhysModal = memo(RCAFiveWhysModalComponent);
export default RCAFiveWhysModal;
