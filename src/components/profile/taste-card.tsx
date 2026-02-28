"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { SUBCULTURES } from "@/lib/data/onboarding";
import type { TasteCardData } from "@/types";

interface TasteCardProps {
  data: TasteCardData;
  compact?: boolean;
}

export function TasteCard({ data, compact = false }: TasteCardProps) {
  const subcultureData = data.subcultures.map(
    (id) =>
      SUBCULTURES.find((s) => s.id === id) ?? {
        id,
        label: id,
        emoji: "🎯",
      }
  );

  return (
    <Card className="overflow-hidden">
      <div className="h-1.5 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500" />
      <CardContent className={compact ? "p-4 space-y-3" : "p-6 space-y-5"}>
        <div className="flex items-center gap-3">
          <Avatar className={compact ? "h-10 w-10" : "h-14 w-14"}>
            <AvatarImage src={data.avatarUrl ?? undefined} />
            <AvatarFallback className="text-lg">
              {data.displayName?.charAt(0)?.toUpperCase() ?? "?"}
            </AvatarFallback>
          </Avatar>
          <div>
            <h3 className={compact ? "font-semibold" : "text-lg font-bold"}>
              {data.displayName}
            </h3>
            <p className="text-sm text-muted-foreground">@{data.username}</p>
          </div>
          {data.profileSource === "data_upload" && (
            <Badge variant="secondary" className="ml-auto text-xs">
              Verified
            </Badge>
          )}
        </div>

        <p
          className={
            compact
              ? "text-sm italic text-muted-foreground"
              : "text-base italic text-muted-foreground"
          }
        >
          &ldquo;{data.vibeDescription}&rdquo;
        </p>

        <div className="flex flex-wrap gap-1.5">
          {subcultureData.slice(0, compact ? 4 : undefined).map((sub) => (
            <Badge key={sub.id} variant="secondary" className="text-xs py-0.5">
              {sub.emoji} {sub.label}
            </Badge>
          ))}
          {compact && subcultureData.length > 4 && (
            <Badge variant="secondary" className="text-xs py-0.5">
              +{subcultureData.length - 4}
            </Badge>
          )}
        </div>

        {!compact && data.creators.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {data.creators.map((handle) => (
              <Badge key={handle} variant="outline" className="text-xs">
                {handle}
              </Badge>
            ))}
          </div>
        )}

        {!compact && data.hashtags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {data.hashtags.map((tag) => (
              <Badge
                key={tag}
                className="text-xs bg-pink-50 text-pink-700 border-pink-200"
                variant="outline"
              >
                #{tag}
              </Badge>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
