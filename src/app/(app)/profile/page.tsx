"use client";

import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { TasteCard } from "@/components/profile/taste-card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import type { TasteCardData } from "@/types";

export default function ProfilePage() {
  const { data: session } = useSession();
  const [profile, setProfile] = useState<TasteCardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProfile() {
      const res = await fetch("/api/profile");
      if (res.ok) {
        const data = await res.json();
        setProfile(data);
      }
      setLoading(false);
    }
    fetchProfile();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <p className="text-muted-foreground animate-pulse">Loading profile...</p>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="text-center space-y-4 py-20">
        <h2 className="text-xl font-bold">No taste profile yet</h2>
        <p className="text-muted-foreground">
          Complete the onboarding quiz to create your profile
        </p>
        <Button asChild>
          <Link href="/onboarding">Start Quiz</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-20">
      <h1 className="text-2xl font-bold">Your Taste Profile</h1>
      <TasteCard data={profile} />

      <div className="flex gap-3">
        <Button variant="outline" className="flex-1" asChild>
          <Link href="/onboarding">Retake Quiz</Link>
        </Button>
        <Button className="flex-1" asChild>
          <Link href="/matches">Find Matches</Link>
        </Button>
      </div>
    </div>
  );
}
