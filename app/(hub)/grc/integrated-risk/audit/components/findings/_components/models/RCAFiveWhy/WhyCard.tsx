"use client";

import { AnimatePresence, motion } from "framer-motion";
import { memo } from "react";
import { FiX } from "react-icons/fi";

import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

import { TagInput } from "./TagInput";
import type { WhyCategory, WhyItem } from "./types";

type WhyCardProps = {
  index: number;
  item: WhyItem;
  onChange: (patch: Partial<WhyItem>) => void;
  onToggle: () => void;
  onRemove: () => void;
};

const WhyCardComponent = ({ index, item, onChange, onToggle, onRemove }: WhyCardProps) => {
  return (
    <Card className="border-border-muted">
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
            className="rounded p-1 text-danger hover:bg-danger-muted"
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
                <Textarea
                  rows={5}
                  value={item.answer}
                  onChange={(e) => onChange({ answer: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                <div className="space-y-1.5">
                  <Label>Category</Label>
                  <Select
                    value={item.category}
                    onValueChange={(v: WhyCategory) => onChange({ category: v })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {(["Process", "People", "Technology", "Policy", "External"] as WhyCategory[]).map(
                        (c) => (
                          <SelectItem key={c} value={c}>
                            {c}
                          </SelectItem>
                        )
                      )}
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
                <Textarea
                  rows={3}
                  value={item.notes}
                  onChange={(e) => onChange({ notes: e.target.value })}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  );
};

export const WhyCard = memo(WhyCardComponent);
