"use client";

import { CREATORS, type Creator } from "@/lib/data/onboarding";
import { cn } from "@/lib/utils";
import { useMemo } from "react";

interface CreatorPickerProps {
  selectedSubcultures: string[];
  selectedCreators: string[];
  onToggle: (handle: string) => void;
}

export function CreatorPicker({
  selectedSubcultures,
  selectedCreators,
  onToggle,
}: CreatorPickerProps) {
  const sortedCreators = useMemo(() => {
    // Show creators matching selected subcultures first
    return [...CREATORS].sort((a, b) => {
      const aMatch = a.categories.some((c) =>
        selectedSubcultures.includes(c)
      );
      const bMatch = b.categories.some((c) =>
        selectedSubcultures.includes(c)
      );
      if (aMatch && !bMatch) return -1;
      if (!aMatch && bMatch) return 1;
      return 0;
    });
  }, [selectedSubcultures]);

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold">Pick creators you vibe with</h2>
        <p className="text-muted-foreground">Select at least 2 creators</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-[400px] overflow-y-auto pr-1">
        {sortedCreators.map((creator) => {
          const isRelevant = creator.categories.some((c) =>
            selectedSubcultures.includes(c)
          );
          return (
            <button
              key={creator.handle}
              onClick={() => onToggle(creator.handle)}
              className={cn(
                "flex flex-col items-center gap-1 rounded-xl border-2 p-3 transition-all hover:scale-[1.02]",
                selectedCreators.includes(creator.handle)
                  ? "border-primary bg-primary/5 shadow-sm"
                  : isRelevant
                    ? "border-transparent bg-muted/80 hover:bg-muted"
                    : "border-transparent bg-muted/30 hover:bg-muted/50"
              )}
            >
              <span className="text-3xl">{creator.avatarEmoji}</span>
              <span className="font-medium text-xs truncate w-full text-center">
                {creator.name}
              </span>
              <span className="text-[10px] text-muted-foreground truncate w-full text-center">
                {creator.handle}
              </span>
            </button>
          );
        })}
      </div>

      <p className="text-center text-sm text-muted-foreground">
        {selectedCreators.length} selected{" "}
        {selectedCreators.length < 2 &&
          `(need ${2 - selectedCreators.length} more)`}
      </p>
    </div>
  );
}
