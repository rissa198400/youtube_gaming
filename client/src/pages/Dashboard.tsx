import VideoCard from "@/components/VideoCard";
import GameCategoryCard from "@/components/GameCategoryCard";
import TVCarousel from "@/components/TVCarousel";
import { Card } from "@/components/ui/card";

export default function Dashboard() {

  const trendingVideos = [
    {
      id: "1",
      title: "Epic Valorant Clutch - 1v5 Ace!",
      channelName: "ProGamer",
      thumbnail: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=640&h=360&fit=crop",
      views: "125K",
      uploadTime: "2 hours ago",
      duration: "12:34",
      isLive: false,
      gameCategory: "Valorant",
    },
    {
      id: "2",
      title: "LIVE: Championship Finals - Best of 5",
      channelName: "EsportsTV",
      thumbnail: "https://images.unsplash.com/photo-1560419015-7c427e8ae5ba?w=640&h=360&fit=crop",
      views: "45K watching",
      uploadTime: "Live now",
      isLive: true,
      gameCategory: "League of Legends",
    },
    {
      id: "3",
      title: "Minecraft Hardcore Series - Episode 50",
      channelName: "CraftMaster",
      thumbnail: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=640&h=360&fit=crop",
      views: "89K",
      uploadTime: "5 hours ago",
      duration: "28:45",
      gameCategory: "Minecraft",
    },
    {
      id: "4",
      title: "Fortnite Season 5 - First Victory Royale",
      channelName: "BattleRoyaleKing",
      thumbnail: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=640&h=360&fit=crop",
      views: "156K",
      uploadTime: "1 day ago",
      duration: "15:20",
      gameCategory: "Fortnite",
    },
    {
      id: "5",
      title: "CS:GO Pro Tips - Improve Your Aim",
      channelName: "TacticalGaming",
      thumbnail: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=640&h=360&fit=crop",
      views: "234K",
      uploadTime: "3 days ago",
      duration: "18:12",
      gameCategory: "CS:GO",
    },
    {
      id: "6",
      title: "LIVE: Speedrun Attempt - World Record",
      channelName: "SpeedRunner99",
      thumbnail: "https://images.unsplash.com/photo-1579373903781-fd5c0c30c4cd?w=640&h=360&fit=crop",
      views: "12K watching",
      uploadTime: "Live now",
      isLive: true,
      gameCategory: "Dark Souls",
    },
  ];

  const gameCategories = [
    {
      id: "valorant",
      name: "Valorant",
      thumbnail: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=300&h=400&fit=crop",
      viewerCount: "2.4M",
      liveStreamCount: 1250,
    },
    {
      id: "lol",
      name: "League of Legends",
      thumbnail: "https://images.unsplash.com/photo-1560419015-7c427e8ae5ba?w=300&h=400&fit=crop",
      viewerCount: "3.1M",
      liveStreamCount: 2100,
    },
    {
      id: "minecraft",
      name: "Minecraft",
      thumbnail: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=300&h=400&fit=crop",
      viewerCount: "1.8M",
      liveStreamCount: 890,
    },
    {
      id: "fortnite",
      name: "Fortnite",
      thumbnail: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=300&h=400&fit=crop",
      viewerCount: "2.9M",
      liveStreamCount: 1680,
    },
  ];

  const liveVideos = trendingVideos.filter((video) => video.isLive);
  const popularVideos = trendingVideos.filter((video) => !video.isLive);

  return (
    <div className="space-y-12 px-8">
      <section>
        <Card className="relative h-[500px] overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1920&h=500&fit=crop"
            alt="Featured gaming content"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-center p-16 max-w-3xl">
            <h1 className="text-6xl font-bold mb-6 text-white">
              Welcome to T6V Gaming
            </h1>
            <p className="text-2xl text-white/90 mb-8">
              Discover the best gaming content, live streams, and esports action
            </p>
          </div>
        </Card>
      </section>

      <TVCarousel title="Popular Game Categories" id="categories">
        {gameCategories.map((game) => (
          <GameCategoryCard key={game.id} {...game} />
        ))}
      </TVCarousel>

      <TVCarousel title="Live Now" id="live">
        {liveVideos.map((video) => (
          <VideoCard key={video.id} {...video} />
        ))}
      </TVCarousel>

      <TVCarousel title="Trending Gaming Videos" id="trending">
        {popularVideos.map((video) => (
          <VideoCard key={video.id} {...video} />
        ))}
      </TVCarousel>

      <TVCarousel title="Recommended For You" id="recommended">
        {trendingVideos.slice().reverse().map((video) => (
          <VideoCard key={video.id} {...video} />
        ))}
      </TVCarousel>
    </div>
  );
}
