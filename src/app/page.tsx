'use client';

import Link from 'next/link';
import { Button } from '@will-and/design-system';

export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-6 text-center">
      <h1 className="text-5xl font-extrabold tracking-tight">
        Conversational Commerce <br />
        <span className="text-primary">API Tester</span>
      </h1>
      <p className="text-xl text-muted-foreground max-w-2xl">
        A technical playground to test payloads for Instagram Messaging, Maya, and PayMongo.
        Configure your API keys in settings to get started.
      </p>
      <div className="flex gap-4">
        <Button asChild internalClassName="px-8 py-6 text-lg">
          <Link href="/settings">Configure Keys</Link>
        </Button>
        <Button variant="outline" asChild internalClassName="px-8 py-6 text-lg">
          <Link href="/meta">Try Meta API</Link>
        </Button>
      </div>
    </div>
  );
}
