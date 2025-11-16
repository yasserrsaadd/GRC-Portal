"use client";

import { Badge } from "@/components/ui/badge";
import React, { memo, useCallback, useState } from "react";

type TagInputProps = {
  value: string[];
  onChange: (tags: string[]) => void;
  placeholder?: string;
};

const TagInputComponent = ({ value, onChange, placeholder }: TagInputProps) => {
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
            <span className="inline-block h-3.5 w-3.5 leading-none">×</span>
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
};

export const TagInput = memo(TagInputComponent);
