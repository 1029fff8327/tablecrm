"use client";

import { SquareDashed } from "lucide-react";

export function EmptyState({ text }: { text: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 py-10 text-sm text-muted-foreground">
      <SquareDashed className="h-10 w-10 opacity-40" />
      <div>{text}</div>
    </div>
  );
}