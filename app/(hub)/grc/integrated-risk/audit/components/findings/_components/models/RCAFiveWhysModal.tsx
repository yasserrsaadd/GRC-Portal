"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import React, { memo, useCallback, useEffect, useMemo, useState } from "react";
import { FiLink, FiPlus, FiX } from "react-icons/fi";

// ===== Types =====
export type WhyCategory = "Process" | "People" | "Technology" | "Policy" | "External";
export type WhyItem = {
  id: string;
  answer: string;
  category: WhyCategory;
  evidenceRefs: string[];
  notes: string;
  collapsed?: boolean;
};
export type RCAFormState = {
  criteria: string;
  condition: string;
  impact: string;
  evidenceIndex: string[];
  whys: WhyItem[];
  successStatement: string;
};

type ModalProps = {
  open: boolean;
  onOpenChange: (next: boolean) => void;
};

type ViewMode = "issue" | "success";

const uid = () => Math.random().toString(36).slice(2, 9);
const MAX_WHYS = 5 as const;

const initialState: RCAFormState = {
  criteria: "",
  condition: "",
  impact: "",
  evidenceIndex: [],
  whys: [],
  successStatement: "",
};

const TagInput = memo(function TagInput({
  value,
  onChange,
  placeholder,
}: {
  value: string[];
  onChange: (tags: string[]) => void;
  placeholder?: string;
}) {
  const [draft, setDraft] = useState("");
  const add = useCallback(() => {
    const t = draft.trim();
    if (!t) return;
    if (value.includes(t)) return setDraft("");
    onChange([...value, t]);
    setDraft("");
  }, [draft, onChange, value]);

  const onKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter") {
        e.preventDefault();
        add();
      } else if (e.key === "Backspace" && !draft && value.length) {
        onChange(value.slice(0, -1));
      }
    },
    [add, draft, onChange, value]
  );

  return (
    <div className="flex flex-wrap gap-2 rounded-md border bg-background px-3 py-2 focus-within:ring-2 focus-within:ring-ring">
      {value.map((tag) => (
        <Badge key={tag} variant="secondary" className="group flex items-center gap-1">
          {tag}
          <button
            type="button"
            aria-label={`Remove ${tag}`}
            className="rounded p-0.5 outline-none transition hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
            onClick={() => onChange(value.filter((t) => t !== tag))}
          >
            <FiX className="h-3.5 w-3.5" />
          </button>
        </Badge>
      ))}
      <input
        className="min-w-[180px] flex-1 bg-transparent outline-none placeholder:text-muted-foreground"
        placeholder={placeholder}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={onKeyDown}
      />
    </div>
  );
});

const WhyCard = memo(function WhyCard({
  index,
  item,
  onChange,
  onToggle,
  onRemove,
}: {
  index: number;
  item: WhyItem;
  onChange: (patch: Partial<WhyItem>) => void;
  onToggle: () => void;
  onRemove: () => void;
}) {
  return (
    <Card className="border-muted-foreground/20">
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2 text-sm font-medium">
          <span className="grid h-5 w-5 place-items-center rounded-full border text-xs">{index + 1}</span>
          <span>Why #{index + 1}?</span>
          <span aria-hidden className="text-muted-foreground">(fact-based)</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            className="rounded p-1 text-muted-foreground hover:bg-muted"
            aria-expanded={!item.collapsed}
            title={item.collapsed ? "Expand" : "Collapse"}
            onClick={onToggle}
          >
            <FiX className={cn("h-4 w-4 transition", !item.collapsed ? "rotate-45" : "rotate-0")} />
          </button>
          <button
            type="button"
            className="rounded p-1 text-destructive hover:bg-destructive/10"
            title="Remove"
            aria-label="Remove Why"
            onClick={onRemove}
          >
            <FiX className="h-4 w-4" />
          </button>
        </div>
      </div>
      <AnimatePresence initial={false}>
        {!item.collapsed && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            <Separator />
            <div className="space-y-3 p-4">
              <div className="space-y-1.5">
                <Label>Answer (fact-based)</Label>
                <Textarea rows={5} value={item.answer} onChange={(e) => onChange({ answer: e.target.value })} />
              </div>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                <div className="space-y-1.5">
                  <Label>Category</Label>
                  <Select value={item.category} onValueChange={(v: WhyCategory) => onChange({ category: v })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {(["Process", "People", "Technology", "Policy", "External"] as WhyCategory[]).map((c) => (
                        <SelectItem key={c} value={c}>
                          {c}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label>Evidence refs for this Why</Label>
                  <TagInput
                    value={item.evidenceRefs}
                    onChange={(tags) => onChange({ evidenceRefs: tags })}
                    placeholder="e.g., WP-23; WP-24"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label>Notes / Assumptions to validate next</Label>
                <Textarea rows={3} value={item.notes} onChange={(e) => onChange({ notes: e.target.value })} />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  );
});

// ===== Modal with Issue/Success switcher (States are independent) =====
const RCAFiveWhysModal = memo(function RCAFiveWhysModal({ open, onOpenChange }: ModalProps) {
  const [successState, setSuccessState] = useState<RCAFormState>(initialState);
  const [issueState, setIssueState] = useState<RCAFormState>(initialState);
  const [mode, setMode] = useState<ViewMode>("success");

  const createEmptyWhy = useCallback(
    (): WhyItem => ({ id: uid(), answer: "", category: "Process", evidenceRefs: [], notes: "" }),
    []
  );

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

  useEffect(() => {
    if (!open) {
      setSuccessState(initialState);
      setIssueState(initialState);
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
      setCurrent((s) => ({ ...s, whys: s.whys.map((w) => (w.id === id ? { ...w, collapsed: !w.collapsed } : w)) }));
    },
    [setCurrent]
  );

  const updateWhy = useCallback(
    (id: string, patch: Partial<WhyItem>) => {
      setCurrent((s) => ({ ...s, whys: s.whys.map((w) => (w.id === id ? { ...w, ...patch } : w)) }));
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

  // ====== Button styles (matching Figma exactly) ======
  const pillBaseClasses =
    "rounded-full px-4 h-9 text-sm font-semibold shadow-none border-none";

  const issueActiveClasses = "bg-[#50A7A8] text-white hover:bg-[#4C9D9E]";
  const issueInactiveClasses = "bg-[#B9D7DB] text-[#4C6570] hover:bg-[#AECFD4]";

  const successActiveClasses = "bg-[#50A7A8] text-white hover:bg-[#4C9D9E]";
  const successInactiveClasses = "bg-[#B9D7DB] text-[#4C6570] hover:bg-[#AECFD4]";

  const issueButtonClasses = useMemo(
    () =>
      cn(
        pillBaseClasses,
        isIssue ? issueActiveClasses : issueInactiveClasses
      ),
    [isIssue]
  );

  const successButtonClasses = useMemo(
    () =>
      cn(
        pillBaseClasses,
        isSuccess ? successActiveClasses : successInactiveClasses
      ),
    [isSuccess]
  );

  const onClickIssue = useCallback(() => setMode("issue"), []);
  const onClickSuccess = useCallback(() => setMode("success"), []);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="!w-[1000px] !max-w-[98vw] p-0 bg-white overflow-hidden">
        <div className="flex max-h-[85vh] h-[85vh] flex-col">
          {/* HEADER */}
          <DialogHeader className="px-5 pb-3 pt-12">
            <DialogTitle className="flex items-center justify-between text-xl font-semibold">
              <span>{isIssue ? "Root Cause Analysis" : "Success Cause Analysis (5 Whys)"}</span>
              <div className="flex items-center gap-2">
                {/* AI Suggest – gradient teal/blue pill */}
                <Button
                  size="sm"
                  variant="default"
                  className="rounded-full px-4 h-9 text-sm font-semibold shadow-none border-none text-white"
                  style={{
                    background: "linear-gradient(90deg, #3E83A1 0%, #70BCC3 100%)",
                  }}
                >
                  ✦ AI Suggest
                </Button>

                {/* Issue / Success buttons with teal & grey states */}
                <Button
                  size="sm"
                  variant="ghost"
                  className={issueButtonClasses}
                  onClick={onClickIssue}
                >
                  Issue
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className={successButtonClasses}
                  onClick={onClickSuccess}
                >
                  Success
                </Button>
              </div>
            </DialogTitle>
            <div className="text-sm text-muted-foreground">Linked to Finding #F-2025-07</div>
          </DialogHeader>

          <Separator />

          <div className="flex-1 overflow-y-auto px-5 py-4">
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div className="space-y-1.5">
                  <Label>Criteria (what should exist)</Label>
                  <Textarea
                    rows={4}
                    placeholder="e.g., Policy AC-12 requires access removal in 24h"
                    value={current.criteria}
                    onChange={(e) => setCurrent((s) => ({ ...s, criteria: e.target.value }))}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>{isIssue ? "Condition (what exists)" : "Outcome (what succeeded)"}</Label>
                  <Textarea
                    rows={4}
                    placeholder={
                      isIssue
                        ? "e.g., 5 of 25 leaver accounts remained active beyond 10 days after termination"
                        : "e.g., 95% of leavers deprovisioned within 24h for last 3 months"
                    }
                    value={current.condition}
                    onChange={(e) => setCurrent((s) => ({ ...s, condition: e.target.value }))}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>{isIssue ? "Impact / Effect" : "Benefit / Positive Effect"}</Label>
                  <Textarea
                    rows={4}
                    placeholder={
                      isIssue
                        ? "e.g., Unauthorized access risk; potential data exposure or non-compliance."
                        : "e.g., Reduced security risk, audit readiness improved, avoided fines."
                    }
                    value={current.impact}
                    onChange={(e) => setCurrent((s) => ({ ...s, impact: e.target.value }))}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <FiLink className="h-4 w-4" />
                  <span>Evidence Index (Workpaper IDs)</span>
                </div>
                <TagInput
                  value={current.evidenceIndex}
                  onChange={(tags) => setCurrent((s) => ({ ...s, evidenceIndex: tags }))}
                  placeholder="Type WP-23, LOG-17, ... then press Enter"
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="text-sm font-semibold">5 Whys</div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span>Up to {MAX_WHYS}</span>
                  <Button size="sm" variant="secondary" className="gap-1" onClick={addWhy} disabled={!canAddWhy}>
                    <FiPlus className="h-4 w-4" /> Add Why
                  </Button>
                </div>
              </div>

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

              <div className="space-y-1.5">
                <Label>{isIssue ? "Issue Cause Statement *" : "Success Cause Statement *"}</Label>
                <Input
                  placeholder={
                    isIssue
                      ? "Because [mechanism], [control/process] failed under [conditions]"
                      : "Because [enabler/mechanism], [control/process] performed under [conditions]"
                  }
                  value={current.successStatement}
                  onChange={(e) => setCurrent((s) => ({ ...s, successStatement: e.target.value }))}
                />
              </div>
            </div>
          </div>

          <Separator />

          {/* FOOTER */}
          <div className="sticky bottom-0 z-10 flex items-center justify-end gap-2 bg-white px-5 py-3">
            <Button variant="ghost" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button onClick={() => onOpenChange(false)}>Save</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
});

export default RCAFiveWhysModal;
