"use client";

import * as React from "react";
import { useRouter } from "next/navigation";

export default function ScribeTranscriptPage() {
  const router = useRouter();

  React.useEffect(() => {
    // Redirect to the central unified consultation workspace
    router.replace("/dashboard/doctor-ai/consultation");
  }, [router]);

  return (
    <div className="flex h-[80vh] items-center justify-center">
      <div className="text-center space-y-2 text-xs text-muted-foreground">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent mx-auto" />
        <p>Loading consultation transcript room...</p>
      </div>
    </div>
  );
}
