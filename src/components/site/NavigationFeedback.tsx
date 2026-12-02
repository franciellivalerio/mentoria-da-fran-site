import { useRouterState } from "@tanstack/react-router";
import { BookOpen } from "lucide-react";
import { useEffect, useState } from "react";

export function NavigationFeedback() {
  const isLoading = useRouterState({ select: (state) => state.isLoading });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!isLoading) {
      setVisible(false);
      return;
    }

    const timer = window.setTimeout(() => setVisible(true), 120);
    return () => window.clearTimeout(timer);
  }, [isLoading]);

  if (!visible || !isLoading) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-5 z-[60] flex justify-center px-4 sm:bottom-8"
    >
      <div className="flex w-full max-w-64 flex-col items-center gap-2.5 rounded-2xl border border-line bg-card px-5 py-4 text-foreground shadow-card">
        <BookOpen
          aria-hidden="true"
          className="size-6 text-primary motion-safe:animate-pulse"
        />
        <span className="font-label text-sm font-semibold">Abrindo página...</span>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-primary/15" aria-hidden="true">
          <div className="h-full w-2/5 rounded-full bg-primary motion-safe:animate-[navigation-progress_1.3s_ease-in-out_infinite]" />
        </div>
      </div>
    </div>
  );
}
