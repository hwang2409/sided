"use client";

import { useEffect, useState } from "react";
import { TasteCard } from "@/components/profile/taste-card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import type { TasteCardData } from "@/types";

interface MatchResult {
  userId: string;
  username: string;
  displayName: string;
  avatarUrl: string | null;
  subcultures: string[];
  creators: string[];
  hashtags: string[];
  similarity: number;
}

export default function MatchesPage() {
  const [matches, setMatches] = useState<MatchResult[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMatches() {
      const res = await fetch("/api/match");
      if (res.ok) {
        const data = await res.json();
        setMatches(data.matches ?? []);
      }
      setLoading(false);
    }
    fetchMatches();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <p className="text-muted-foreground animate-pulse">
          Finding your matches...
        </p>
      </div>
    );
  }

  if (matches.length === 0) {
    return (
      <div className="text-center space-y-4 py-20">
        <h2 className="text-xl font-bold">No matches yet</h2>
        <p className="text-muted-foreground">
          Complete your taste profile to find matches, or invite friends to join!
        </p>
        <Button asChild>
          <Link href="/onboarding">Set Up Profile</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-20">
      <div>
        <h1 className="text-2xl font-bold">Your Matches</h1>
        <p className="text-muted-foreground">
          People on your side
        </p>
      </div>

      <div className="space-y-4">
        {matches.map((match) => (
          <Link
            key={match.userId}
            href={`/profile/${match.username}`}
            className="block"
          >
            <div className="relative">
              <TasteCard
                data={{
                  username: match.username,
                  displayName: match.displayName,
                  avatarUrl: match.avatarUrl,
                  subcultures: match.subcultures,
                  creators: match.creators,
                  hashtags: match.hashtags,
                  vibeDescription: "",
                  profileSource: "onboarding",
                }}
                compact
              />
              <div className="absolute top-4 right-4">
                <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
                  {match.similarity}% match
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
