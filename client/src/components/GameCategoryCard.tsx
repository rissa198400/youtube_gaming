import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Eye, Radio } from "lucide-react";

interface GameCategoryCardProps {
  id: string;
  name: string;
  thumbnail: string;
  viewerCount: string;
  liveStreamCount: number;
}

export default function GameCategoryCard({
  id,
  name,
  thumbnail,
  viewerCount,
  liveStreamCount,
}: GameCategoryCardProps) {
  return (
    <Card 
      className="overflow-hidden active-elevate-2 transition-all cursor-pointer group flex-shrink-0 w-[280px] focus-within:ring-4 focus-within:ring-primary focus-within:scale-105"
      data-testid={`card-game-${id}`}
      tabIndex={0}
    >
      <div className="relative aspect-[3/4] overflow-hidden">
        <img
          src={thumbnail}
          alt={name}
          className="w-full h-full object-cover transition-transform group-focus-within:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <h3 
            className="font-semibold text-2xl mb-3 text-white"
            data-testid="text-game-name"
          >
            {name}
          </h3>
          
          <div className="flex items-center gap-4 text-base text-white/90">
            <div className="flex items-center gap-1.5">
              <Eye className="h-4 w-4" />
              <span data-testid="text-viewer-count">{viewerCount}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Radio className="h-4 w-4" />
              <span data-testid="text-stream-count">{liveStreamCount} live</span>
            </div>
          </div>
        </div>
        
        {liveStreamCount > 0 && (
          <Badge 
            variant="destructive" 
            className="absolute top-2 right-2"
            data-testid="badge-live-count"
          >
            {liveStreamCount}+ LIVE
          </Badge>
        )}
      </div>
    </Card>
  );
}
