"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SUBCULTURES } from "@/lib/data/onboarding";

interface TasteRevealProps {
  subcultures: string[];
  creators: string[];
  hashtags: string[];
  vibeDescription: string;
  onContinue: () => void;
  loading?: boolean;
}

export function TasteReveal({
  subcultures,
  creators,
  hashtags,
  vibeDescription,
  onContinue,
  loading,
}: TasteRevealProps) {
  const subcultureData = subcultures.map(
    (id) => SUBCULTURES.find((s) => s.id === id) ?? { id, label: id, emoji: "🎯" }
  );

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold">Your taste profile</h2>
        <p className="text-muted-foreground">Here&apos;s what makes you, you</p>
      </div>

      <Card className="overflow-hidden">
        <div className="h-2 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500" />
        <CardContent className="p-6 space-y-5">
          <div className="text-center">
            <p className="text-lg font-semibold italic text-muted-foreground">
              &ldquo;{vibeDescription}&rdquo;
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Your subcultures
            </h3>
            <div className="flex flex-wrap gap-2">
              {subcultureData.map((sub) => (
                <Badge
                  key={sub.id}
                  variant="secondary"
                  className="text-sm py-1 px-3"
                >
                  {sub.emoji} {sub.label}
                </Badge>
              ))}
            </div>
          </div>

          {creators.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Creators you follow
              </h3>
              <div className="flex flex-wrap gap-2">
                {creators.map((handle) => (
                  <Badge key={handle} variant="outline" className="text-sm">
                    {handle}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {hashtags.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Vibes
              </h3>
              <div className="flex flex-wrap gap-2">
                {hashtags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="secondary"
                    className="text-sm bg-pink-50 text-pink-700"
                  >
                    #{tag}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Button
        className="w-full h-12 text-base"
        size="lg"
        onClick={onContinue}
        disabled={loading}
      >
        {loading ? "Setting up your profile..." : "Find your side"}
      </Button>
    </div>
  );
}
