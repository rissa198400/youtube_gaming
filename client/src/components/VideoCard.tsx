import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Eye } from "lucide-react";
import LiveBadge from "./LiveBadge";

interface VideoCardProps {
  id: string;
  title: string;
  channelName: string;
  channelAvatar?: string;
  thumbnail: string;
  views: string;
  uploadTime: string;
  duration?: string;
  isLive?: boolean;
  gameCategory?: string;
}

export default function VideoCard({
  id,
  title,
  channelName,
  channelAvatar,
  thumbnail,
  views,
  uploadTime,
  duration,
  isLive,
  gameCategory,
}: VideoCardProps) {
  return (
    <Card 
      className="overflow-hidden active-elevate-2 transition-all cursor-pointer group flex-shrink-0 w-[400px] focus-within:ring-4 focus-within:ring-primary focus-within:scale-105"
      data-testid={`card-video-${id}`}
      tabIndex={0}
    >
      <div className="relative aspect-video overflow-hidden">
        <img
          src={thumbnail}
          alt={title}
          className="w-full h-full object-cover transition-transform group-focus-within:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-focus-within:opacity-100 transition-opacity" />
        
        {isLive && (
          <div className="absolute top-2 left-2">
            <LiveBadge />
          </div>
        )}
        
        {duration && !isLive && (
          <Badge 
            className="absolute bottom-2 right-2 bg-black/80 text-white border-0"
            data-testid="text-duration"
          >
            {duration}
          </Badge>
        )}
        
        {gameCategory && (
          <Badge 
            variant="secondary" 
            className="absolute top-2 right-2"
            data-testid="text-category"
          >
            {gameCategory}
          </Badge>
        )}
      </div>
      
      <div className="p-6">
        <div className="flex gap-4">
          <Avatar className="h-12 w-12 flex-shrink-0">
            <AvatarImage src={channelAvatar} alt={channelName} />
            <AvatarFallback>{channelName[0]}</AvatarFallback>
          </Avatar>
          
          <div className="flex-1 min-w-0">
            <h3 
              className="font-medium text-xl line-clamp-2 mb-2"
              data-testid="text-video-title"
            >
              {title}
            </h3>
            <p className="text-base text-muted-foreground mb-1" data-testid="text-channel-name">
              {channelName}
            </p>
            <div className="flex items-center gap-3 text-base text-muted-foreground">
              <div className="flex items-center gap-2">
                <Eye className="h-4 w-4" />
                <span data-testid="text-views">{views}</span>
              </div>
              <span>•</span>
              <span data-testid="text-upload-time">{uploadTime}</span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
