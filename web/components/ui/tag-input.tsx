"use client";

import * as React from "react";
import { X } from "lucide-react";

type TagInputProps = {
  value: string[];
  onChange: (next: string[]) => void;
  placeholder?: string;
};

export function TagInput({ value, onChange, placeholder = "Add tag and press Enter" }: TagInputProps) {
  const [draft, setDraft] = React.useState("");

  const addTag = React.useCallback(
    (raw: string) => {
      const tag = raw.trim();
      if (!tag || value.includes(tag)) {
        return;
      }
      onChange([...value, tag]);
    },
    [onChange, value]
  );

  return (
    <div className="rounded-xl border border-borderGlass bg-white/[0.02] px-3 py-2">
      <div className="mb-2 flex flex-wrap gap-2">
        {value.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center gap-1 rounded-full border border-borderStrong bg-white/[0.04] px-2 py-1 text-xs text-textMain"
          >
            {tag}
            <button
              type="button"
              onClick={() => onChange(value.filter((entry) => entry !== tag))}
              className="text-muted transition hover:text-textMain"
              aria-label={`Remove ${tag}`}
            >
              <X className="h-3 w-3" />
            </button>
          </span>
        ))}
      </div>
      <input
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === ",") {
            event.preventDefault();
            addTag(draft);
            setDraft("");
          }
          if (event.key === "Backspace" && !draft && value.length) {
            onChange(value.slice(0, -1));
          }
        }}
        onBlur={() => {
          addTag(draft);
          setDraft("");
        }}
        placeholder={placeholder}
        className="w-full border-none bg-transparent text-sm text-textMain outline-none placeholder:text-muted2"
      />
    </div>
  );
}
