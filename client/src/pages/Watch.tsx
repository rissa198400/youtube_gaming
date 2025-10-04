import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { ThumbsUp, Share2, Play } from "lucide-react";
import LiveBadge from "@/components/LiveBadge";
import TVCarousel from "@/components/TVCarousel";
import VideoCard from "@/components/VideoCard";

export default function Watch() {
  const relatedVideos = [
    {
      id: "r1",
      title: "Pro Player Tips for Valorant",
      channelName: "GameAcademy",
      thumbnail: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=640&h=360&fit=crop",
      views: "89K",
      uploadTime: "1 day ago",
      duration: "16:22",
      gameCategory: "Valorant",
    },
    {
      id: "r2",
      title: "Best Valorant Plays - Week 10",
      channelName: "HighlightsTV",
      thumbnail: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=640&h=360&fit=crop",
      views: "156K",
      uploadTime: "3 days ago",
      duration: "22:15",
      gameCategory: "Valorant",
    },
    {
      id: "r3",
      title: "LIVE: Ranked Grind to Radiant",
      channelName: "ProGamer",
      thumbnail: "https://images.unsplash.com/photo-1560419015-7c427e8ae5ba?w=640&h=360&fit=crop",
      views: "8K watching",
      uploadTime: "Live now",
      isLive: true,
      gameCategory: "Valorant",
    },
  ];

  return (
    <div className="px-8 space-y-8">
      <div className="space-y-6">
        <Card className="aspect-video bg-black flex items-center justify-center overflow-hidden">
          <div className="text-center p-12">
            <Play className="h-24 w-24 mx-auto mb-4 text-primary" />
            <div className="text-2xl text-muted-foreground mb-2">
              YouTube Player Embed
            </div>
            <div className="text-lg text-muted-foreground">
              Video ID: demo123
            </div>
            <div className="mt-6">
              <LiveBadge />
            </div>
          </div>
        </Card>

        <div className="space-y-4">
          <div className="flex items-start justify-between gap-6">
            <h1 className="text-4xl font-semibold flex-1" data-testid="text-player-title">
              Epic Valorant Clutch - 1v5 Ace Championship Finals
            </h1>
            <div className="flex gap-3">
              <Button variant="default" size="lg" className="text-lg px-8" data-testid="button-like">
                <ThumbsUp className="h-5 w-5 mr-3" />
                8.5K
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8" data-testid="button-share">
                <Share2 className="h-5 w-5 mr-3" />
                Share
              </Button>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16">
              <AvatarImage src="" alt="ProGamer" />
              <AvatarFallback>PG</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="text-2xl font-medium" data-testid="text-player-channel">
                ProGamer
              </div>
              <div className="text-lg text-muted-foreground" data-testid="text-player-views">
                125K views
              </div>
            </div>
            <Button variant="default" size="lg" className="text-lg px-10" data-testid="button-subscribe">
              Subscribe
            </Button>
          </div>
        </div>
      </div>

      <TVCarousel title="Up Next" id="related">
        {relatedVideos.map((video) => (
          <VideoCard key={video.id} {...video} />
        ))}
      </TVCarousel>
    </div>
  );
}
