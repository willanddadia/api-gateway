'use client';

import { Button } from "@will-and/design-system";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6">
      <h1 className="text-5xl font-extrabold tracking-tight text-primary">
        Conversational Commerce <br />
        <span className="text-foreground">API Tester</span>
      </h1>
      <p className="text-xl text-muted-foreground max-w-2xl">
        A technical playground for testing and simulating API payloads.
        Configure your credentials directly on each page to get started.
      </p>

      <div className="flex flex-col gap-4 pt-4">
        <Button asChild size="md" internalClassName="w-64 bg-primary hover:bg-primary/90 text-white border-0">
          <Link href="/meta">Start with Meta API</Link>
        </Button>
        <Button variant="secondary" asChild size="md" internalClassName="w-64">
          <Link href="/maya">Maya API</Link>
        </Button>
      </div>
    </div>
  );
}
