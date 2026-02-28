"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { CompatibilityResult } from "@/types";

interface CompatibilityDisplayProps {
  result: CompatibilityResult;
  otherUserName: string;
}

export function CompatibilityDisplay({
  result,
  otherUserName,
}: CompatibilityDisplayProps) {
  const scoreColor =
    result.score >= 80
      ? "text-green-600"
      : result.score >= 60
        ? "text-yellow-600"
        : result.score >= 40
          ? "text-orange-600"
          : "text-red-600";

  const scoreLabel =
    result.score >= 80
      ? "Taste twins!"
      : result.score >= 60
        ? "Great match"
        : result.score >= 40
          ? "Some overlap"
          : "Different vibes";

  return (
    <Card>
      <CardContent className="p-6 space-y-4">
        <div className="text-center space-y-1">
          <div className={`text-5xl font-bold ${scoreColor}`}>
            {result.score}
          </div>
          <p className="text-sm text-muted-foreground">
            compatibility with {otherUserName}
          </p>
          <p className="text-base font-medium">{scoreLabel}</p>
        </div>

        {result.sharedSubcultures.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Shared subcultures
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {result.sharedSubcultures.map((sub) => (
                <Badge key={sub} variant="secondary" className="text-xs">
                  {sub}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {result.sharedCreators.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Both follow
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {result.sharedCreators.map((creator) => (
                <Badge key={creator} variant="outline" className="text-xs">
                  {creator}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {result.sharedHashtags.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Shared vibes
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {result.sharedHashtags.map((tag) => (
                <Badge
                  key={tag}
                  className="text-xs bg-pink-50 text-pink-700 border-pink-200"
                  variant="outline"
                >
                  #{tag}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
