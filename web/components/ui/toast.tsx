import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ToastMessage } from "@/components/ui/use-toast";

type ToastProps = ToastMessage & {
  onDismiss: (id: string) => void;
};

export function Toast({ id, title, description, variant = "default", onDismiss }: ToastProps) {
  return (
    <div
      className={cn(
        "glass-panel-strong w-full max-w-sm rounded-xl p-4 shadow-glass",
        variant === "destructive" && "border-danger/60"
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="space-y-1">
          <p className="text-sm font-semibold text-textMain">{title}</p>
          {description ? <p className="text-xs text-muted">{description}</p> : null}
        </div>
        <button
          type="button"
          onClick={() => onDismiss(id)}
          className="rounded-md p-1 text-muted transition hover:bg-white/[0.08] hover:text-textMain"
          aria-label="Dismiss"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
