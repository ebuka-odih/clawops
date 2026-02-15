import { Badge } from "@/components/ui/badge";

type Status = "generating" | "draft" | "approved" | "rejected";

type StatusChipProps = {
  status: Status;
};

const styles: Record<Status, string> = {
  generating: "border-accent2/45 bg-accent2/10 text-indigo-200",
  draft: "border-amber-400/45 bg-amber-400/10 text-amber-200",
  approved: "border-emerald-400/45 bg-emerald-400/10 text-emerald-200",
  rejected: "border-danger/55 bg-danger/10 text-red-200"
};

export function StatusChip({ status }: StatusChipProps) {
  return (
    <Badge className={styles[status]}>
      {status.slice(0, 1).toUpperCase()}
      {status.slice(1)}
    </Badge>
  );
}
