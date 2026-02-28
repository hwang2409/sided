"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { SubculturePicker } from "@/components/onboarding/subculture-picker";
import { CreatorPicker } from "@/components/onboarding/creator-picker";
import { SwipeCards } from "@/components/onboarding/swipe-cards";
import { TasteReveal } from "@/components/onboarding/taste-reveal";
import { SWIPE_ITEMS } from "@/lib/data/onboarding";
import { generateVibeDescription } from "@/lib/matching/vibe";

type Step = "subcultures" | "creators" | "swipe" | "reveal";

const STEPS: Step[] = ["subcultures", "creators", "swipe", "reveal"];

export default function OnboardingPage() {
  const router = useRouter();
  const { data: session } = useSession();
  const [step, setStep] = useState<Step>("subcultures");
  const [subcultures, setSubcultures] = useState<string[]>([]);
  const [creators, setCreators] = useState<string[]>([]);
  const [likedHashtags, setLikedHashtags] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);

  const stepIndex = STEPS.indexOf(step);
  const progress = ((stepIndex + 1) / STEPS.length) * 100;

  const toggleSubculture = useCallback((id: string) => {
    setSubcultures((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  }, []);

  const toggleCreator = useCallback((handle: string) => {
    setCreators((prev) =>
      prev.includes(handle)
        ? prev.filter((c) => c !== handle)
        : [...prev, handle]
    );
  }, []);

  const handleSwipeComplete = useCallback((liked: string[]) => {
    // Convert swipe item IDs to hashtag labels
    const hashtags = liked
      .map((id) => SWIPE_ITEMS.find((item) => item.id === id)?.label)
      .filter(Boolean)
      .map((label) => label!.replace("#", ""));
    setLikedHashtags(hashtags);
    setStep("reveal");
  }, []);

  const handleFinish = async () => {
    if (!session?.user?.id) {
      router.push("/login");
      return;
    }

    setSaving(true);
    try {
      const res = await fetch("/api/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subcultures,
          creators,
          hashtags: likedHashtags,
          sounds: [],
        }),
      });

      if (res.ok) {
        router.push("/feed");
      }
    } finally {
      setSaving(false);
    }
  };

  const canAdvance = () => {
    switch (step) {
      case "subcultures":
        return subcultures.length >= 3;
      case "creators":
        return creators.length >= 2;
      default:
        return true;
    }
  };

  const vibeDescription = generateVibeDescription(subcultures);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      <div className="mx-auto max-w-lg p-4 space-y-6">
        <div className="flex items-center gap-3">
          {stepIndex > 0 && step !== "reveal" && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setStep(STEPS[stepIndex - 1])}
            >
              Back
            </Button>
          )}
          <Progress value={progress} className="flex-1" />
          <span className="text-xs text-muted-foreground">
            {stepIndex + 1}/{STEPS.length}
          </span>
        </div>

        {step === "subcultures" && (
          <SubculturePicker
            selected={subcultures}
            onToggle={toggleSubculture}
          />
        )}

        {step === "creators" && (
          <CreatorPicker
            selectedSubcultures={subcultures}
            selectedCreators={creators}
            onToggle={toggleCreator}
          />
        )}

        {step === "swipe" && <SwipeCards onComplete={handleSwipeComplete} />}

        {step === "reveal" && (
          <TasteReveal
            subcultures={subcultures}
            creators={creators}
            hashtags={likedHashtags}
            vibeDescription={vibeDescription}
            onContinue={handleFinish}
            loading={saving}
          />
        )}

        {step !== "reveal" && step !== "swipe" && (
          <Button
            className="w-full"
            size="lg"
            disabled={!canAdvance()}
            onClick={() => setStep(STEPS[stepIndex + 1])}
          >
            Continue
          </Button>
        )}
      </div>
    </div>
  );
}
