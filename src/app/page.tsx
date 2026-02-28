"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (session) {
      router.push("/feed");
    }
  }, [session, router]);

  if (status === "loading") {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="animate-pulse text-lg text-muted-foreground">
          Loading...
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 p-4">
      <div className="max-w-md text-center space-y-8">
        <div className="space-y-4">
          <h1 className="text-5xl font-bold tracking-tight">
            Sided
          </h1>
          <p className="text-xl text-muted-foreground">
            What side are you on?
          </p>
          <p className="text-sm text-muted-foreground max-w-sm mx-auto">
            Discover your taste profile, see compatibility scores with friends,
            and match with people who share your vibe.
          </p>
        </div>

        <div className="space-y-3">
          <Button asChild className="w-full h-12 text-base" size="lg">
            <Link href="/register">Get Started</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="w-full h-12 text-base"
            size="lg"
          >
            <Link href="/login">Sign In</Link>
          </Button>
        </div>

        <p className="text-xs text-muted-foreground">
          30 seconds to discover your taste profile
        </p>
      </div>
    </div>
  );
}
