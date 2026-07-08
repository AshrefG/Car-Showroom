"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[app] unhandled error", error);
  }, [error]);

  return (
    <main className="flex min-h-[100dvh] flex-col items-center justify-center gap-6 px-6 text-center">
      <h1 className="display-tight text-4xl font-bold md:text-6xl">
        A brief pit stop.
      </h1>
      <p className="max-w-sm text-frost-muted">
        Something went wrong on our side. Try again; the engine is still warm.
      </p>
      <Button onClick={reset}>Try again</Button>
    </main>
  );
}
