"use client";

import { SUBCULTURES, type Subculture } from "@/lib/data/onboarding";
import { cn } from "@/lib/utils";

interface SubculturePickerProps {
  selected: string[];
  onToggle: (id: string) => void;
}

export function SubculturePicker({
  selected,
  onToggle,
}: SubculturePickerProps) {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold">What side are you on?</h2>
        <p className="text-muted-foreground">
          Pick at least 3 subcultures that match your vibe
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {SUBCULTURES.map((sub) => (
          <button
            key={sub.id}
            onClick={() => onToggle(sub.id)}
            className={cn(
              "flex items-center gap-2 rounded-xl border-2 p-3 text-left transition-all hover:scale-[1.02]",
              selected.includes(sub.id)
                ? "border-primary bg-primary/5 shadow-sm"
                : "border-transparent bg-muted/50 hover:bg-muted"
            )}
          >
            <span className="text-2xl">{sub.emoji}</span>
            <span className="font-medium text-sm">{sub.label}</span>
          </button>
        ))}
      </div>

      <p className="text-center text-sm text-muted-foreground">
        {selected.length} selected{" "}
        {selected.length < 3 && `(need ${3 - selected.length} more)`}
      </p>
    </div>
  );
}
