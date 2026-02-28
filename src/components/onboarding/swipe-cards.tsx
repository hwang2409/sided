"use client";

import { useState, useCallback } from "react";
import { SWIPE_ITEMS, type SwipeItem } from "@/lib/data/onboarding";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface SwipeCardsProps {
  onComplete: (liked: string[]) => void;
}

export function SwipeCards({ onComplete }: SwipeCardsProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [liked, setLiked] = useState<string[]>([]);
  const [direction, setDirection] = useState<"left" | "right" | null>(null);

  const currentItem = SWIPE_ITEMS[currentIndex];
  const isFinished = currentIndex >= SWIPE_ITEMS.length;

  const handleSwipe = useCallback(
    (isLike: boolean) => {
      setDirection(isLike ? "right" : "left");

      if (isLike && currentItem) {
        setLiked((prev) => [...prev, currentItem.id]);
      }

      setTimeout(() => {
        setDirection(null);
        setCurrentIndex((i) => i + 1);
      }, 200);
    },
    [currentItem]
  );

  if (isFinished) {
    onComplete(liked);
    return null;
  }

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold">Quick vibes check</h2>
        <p className="text-muted-foreground">
          Swipe right if you love it, left if not your thing
        </p>
      </div>

      <div className="flex justify-center">
        <div className="relative w-72 h-80">
          {/* Stack preview */}
          {SWIPE_ITEMS.slice(currentIndex + 1, currentIndex + 3).map(
            (item, i) => (
              <div
                key={item.id}
                className="absolute inset-0 rounded-2xl border bg-card shadow-sm"
                style={{
                  transform: `scale(${1 - (i + 1) * 0.05}) translateY(${(i + 1) * 8}px)`,
                  zIndex: -i - 1,
                  opacity: 1 - (i + 1) * 0.2,
                }}
              />
            )
          )}

          {/* Current card */}
          <div
            className={cn(
              "absolute inset-0 rounded-2xl border-2 bg-card shadow-lg flex flex-col items-center justify-center gap-4 p-6 transition-transform duration-200",
              direction === "left" && "-translate-x-full -rotate-12 opacity-0",
              direction === "right" && "translate-x-full rotate-12 opacity-0"
            )}
          >
            <span className="text-5xl">
              {currentItem.type === "hashtag" ? "#" : "🎵"}
            </span>
            <h3 className="text-xl font-bold">{currentItem.label}</h3>
            <p className="text-sm text-muted-foreground text-center">
              {currentItem.description}
            </p>
            <div className="text-xs text-muted-foreground">
              {currentIndex + 1} / {SWIPE_ITEMS.length}
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center gap-6">
        <Button
          size="lg"
          variant="outline"
          className="h-14 w-14 rounded-full text-xl"
          onClick={() => handleSwipe(false)}
        >
          &times;
        </Button>
        <Button
          size="lg"
          className="h-14 w-14 rounded-full text-xl bg-pink-500 hover:bg-pink-600"
          onClick={() => handleSwipe(true)}
        >
          &hearts;
        </Button>
      </div>

      <p className="text-center text-xs text-muted-foreground">
        {liked.length} liked so far
      </p>
    </div>
  );
}
