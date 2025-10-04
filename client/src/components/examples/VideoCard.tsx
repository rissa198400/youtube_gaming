import VideoCard from '../VideoCard';

export default function VideoCardExample() {
  return (
    <div className="w-full max-w-sm">
      <VideoCard
        id="1"
        title="Epic Valorant Clutch - 1v5 Ace!"
        channelName="ProGamer"
        thumbnail="https://images.unsplash.com/photo-1542751371-adc38448a05e?w=640&h=360&fit=crop"
        views="125K"
        uploadTime="2 hours ago"
        duration="12:34"
        isLive={false}
        gameCategory="Valorant"
      />
    </div>
  );
}
