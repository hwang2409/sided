"use client";

import { useParams } from "next/navigation";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { TasteCard } from "@/components/profile/taste-card";
import { CompatibilityDisplay } from "@/components/matching/compatibility-display";
import { Button } from "@/components/ui/button";
import type { TasteCardData, CompatibilityResult } from "@/types";

export default function UserProfilePage() {
  const params = useParams();
  const username = params.username as string;
  const { data: session } = useSession();
  const [profile, setProfile] = useState<TasteCardData | null>(null);
  const [compatibility, setCompatibility] =
    useState<CompatibilityResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [friendStatus, setFriendStatus] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      const profileRes = await fetch(`/api/profile/${username}`);
      if (profileRes.ok) {
        const data = await profileRes.json();
        setProfile(data.profile);
        setCompatibility(data.compatibility);
        setFriendStatus(data.friendshipStatus);
      }
      setLoading(false);
    }
    fetchData();
  }, [username]);

  const handleAddFriend = async () => {
    if (!profile) return;
    const res = await fetch("/api/social/friend-request", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username }),
    });
    if (res.ok) {
      setFriendStatus("pending");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <p className="text-muted-foreground animate-pulse">Loading...</p>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="text-center py-20">
        <h2 className="text-xl font-bold">User not found</h2>
        <p className="text-muted-foreground">
          This user doesn&apos;t exist or hasn&apos;t set up their profile yet
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-20">
      <TasteCard data={profile} />

      {compatibility && (
        <CompatibilityDisplay
          result={compatibility}
          otherUserName={profile.displayName}
        />
      )}

      {friendStatus === null && (
        <Button className="w-full" onClick={handleAddFriend}>
          Add Friend
        </Button>
      )}
      {friendStatus === "pending" && (
        <Button className="w-full" variant="outline" disabled>
          Request Sent
        </Button>
      )}
      {friendStatus === "accepted" && (
        <Button className="w-full" variant="secondary" disabled>
          Friends
        </Button>
      )}
    </div>
  );
}
