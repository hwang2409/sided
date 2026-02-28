"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { CompatibilityDisplay } from "@/components/matching/compatibility-display";
import type { CompatibilityResult } from "@/types";

export default function CompatibilityPage() {
  const params = useParams();
  const userId = params.userId as string;
  const [result, setResult] = useState<CompatibilityResult | null>(null);
  const [otherUserName, setOtherUserName] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCompatibility() {
      const res = await fetch(`/api/match/compatibility?userId=${userId}`);
      if (res.ok) {
        const data = await res.json();
        setResult(data.compatibility);
        setOtherUserName(data.username);
      }
      setLoading(false);
    }
    fetchCompatibility();
  }, [userId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <p className="text-muted-foreground animate-pulse">
          Calculating compatibility...
        </p>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="text-center py-20">
        <h2 className="text-xl font-bold">Can&apos;t calculate compatibility</h2>
        <p className="text-muted-foreground">
          Both users need a taste profile to see compatibility
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-20">
      <h1 className="text-2xl font-bold">Compatibility Check</h1>
      <CompatibilityDisplay result={result} otherUserName={otherUserName} />
    </div>
  );
}
