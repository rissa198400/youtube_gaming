import VideoPlayer from '../VideoPlayer';

export default function VideoPlayerExample() {
  const mockMessages = [
    {
      id: "1",
      username: "GamerPro123",
      message: "This is amazing!",
      timestamp: "2m ago",
    },
    {
      id: "2",
      username: "StreamFan",
      message: "Best gameplay I've seen today",
      timestamp: "5m ago",
    },
    {
      id: "3",
      username: "EsportsLover",
      message: "That clutch was insane!",
      timestamp: "8m ago",
    },
  ];

  return (
    <VideoPlayer
      videoId="demo123"
      title="Epic Valorant Clutch - 1v5 Ace Championship Finals"
      channelName="ProGamer"
      views="125K"
      likes="8.5K"
      isLive={true}
      chatMessages={mockMessages}
    />
  );
}
