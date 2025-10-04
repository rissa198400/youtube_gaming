import { Badge } from "@/components/ui/badge";

interface LiveBadgeProps {
  className?: string;
}

export default function LiveBadge({ className }: LiveBadgeProps) {
  return (
    <Badge 
      variant="destructive" 
      className={`gap-1.5 ${className}`}
      data-testid="badge-live"
    >
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
      </span>
      LIVE
    </Badge>
  );
}
