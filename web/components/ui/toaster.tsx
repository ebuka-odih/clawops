"use client";

import { Toast } from "@/components/ui/toast";
import { useToast } from "@/components/ui/use-toast";

export function Toaster() {
  const { toasts, dismissToast } = useToast();

  return (
    <div className="fixed right-4 top-4 z-[60] flex w-[calc(100vw-2rem)] max-w-sm flex-col gap-2">
      {toasts.map((item) => (
        <Toast key={item.id} {...item} onDismiss={dismissToast} />
      ))}
    </div>
  );
}
