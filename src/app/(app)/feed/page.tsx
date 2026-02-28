"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { TasteCard } from "@/components/profile/taste-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import type { TasteCardData } from "@/types";

interface FeedItem {
  profile: TasteCardData;
  compatibilityScore: number | null;
}

export default function FeedPage() {
  const { data: session } = useSession();
  const [feedItems, setFeedItems] = useState<FeedItem[]>([]);
  const [pendingRequests, setPendingRequests] = useState<
    { id: string; username: string }[]
  >([]);
  const [addUsername, setAddUsername] = useState("");
  const [addError, setAddError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchFeed() {
      const [feedRes, requestsRes] = await Promise.all([
        fetch("/api/social/feed"),
        fetch("/api/social/requests"),
      ]);

      if (feedRes.ok) {
        const data = await feedRes.json();
        setFeedItems(data.feed ?? []);
      }
      if (requestsRes.ok) {
        const data = await requestsRes.json();
        setPendingRequests(data.requests ?? []);
      }
      setLoading(false);
    }
    fetchFeed();
  }, []);

  const handleAddFriend = async (e: React.FormEvent) => {
    e.preventDefault();
    setAddError("");
    const res = await fetch("/api/social/friend-request", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: addUsername }),
    });
    if (res.ok) {
      setAddUsername("");
    } else {
      const data = await res.json();
      setAddError(data.error || "Failed to send request");
    }
  };

  const handleAcceptRequest = async (friendshipId: string) => {
    const res = await fetch("/api/social/accept", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ friendshipId }),
    });
    if (res.ok) {
      setPendingRequests((prev) => prev.filter((r) => r.id !== friendshipId));
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <p className="text-muted-foreground animate-pulse">Loading feed...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-20">
      <div>
        <h1 className="text-2xl font-bold">Feed</h1>
        <p className="text-muted-foreground">
          See your friends&apos; taste profiles
        </p>
      </div>

      {/* Add friend */}
      <Card>
        <CardContent className="p-4">
          <form onSubmit={handleAddFriend} className="flex gap-2">
            <Input
              placeholder="Add friend by username"
              value={addUsername}
              onChange={(e) => setAddUsername(e.target.value)}
              className="flex-1"
            />
            <Button type="submit" size="sm">
              Add
            </Button>
          </form>
          {addError && (
            <p className="text-sm text-destructive mt-2">{addError}</p>
          )}
        </CardContent>
      </Card>

      {/* Pending requests */}
      {pendingRequests.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Friend Requests
          </h2>
          {pendingRequests.map((req) => (
            <Card key={req.id}>
              <CardContent className="p-4 flex items-center justify-between">
                <span className="font-medium">@{req.username}</span>
                <Button
                  size="sm"
                  onClick={() => handleAcceptRequest(req.id)}
                >
                  Accept
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Friends feed */}
      {feedItems.length === 0 ? (
        <div className="text-center space-y-4 py-10">
          <p className="text-muted-foreground">
            No friends yet! Add someone to see their taste profile.
          </p>
          <Button asChild variant="outline">
            <Link href="/matches">Browse Matches Instead</Link>
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {feedItems.map((item) => (
            <Link
              key={item.profile.username}
              href={`/profile/${item.profile.username}`}
              className="block"
            >
              <div className="relative">
                <TasteCard data={item.profile} compact />
                {item.compatibilityScore !== null && (
                  <div className="absolute top-4 right-4">
                    <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
                      {item.compatibilityScore}%
                    </span>
                  </div>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
