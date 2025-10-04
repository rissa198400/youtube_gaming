import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ThumbsUp, Share2, MoreHorizontal } from "lucide-react";
import LiveBadge from "./LiveBadge";

interface ChatMessage {
  id: string;
  username: string;
  avatar?: string;
  message: string;
  timestamp: string;
}

interface VideoPlayerProps {
  videoId: string;
  title: string;
  channelName: string;
  channelAvatar?: string;
  views: string;
  likes: string;
  isLive?: boolean;
  chatMessages?: ChatMessage[];
}

export default function VideoPlayer({
  videoId,
  title,
  channelName,
  channelAvatar,
  views,
  likes,
  isLive,
  chatMessages = [],
}: VideoPlayerProps) {
  const [chatMessage, setChatMessage] = useState("");
  const [localMessages, setLocalMessages] = useState<ChatMessage[]>(chatMessages);

  const handleSendMessage = () => {
    if (chatMessage.trim()) {
      const newMessage: ChatMessage = {
        id: Date.now().toString(),
        username: "You",
        message: chatMessage,
        timestamp: "Just now",
      };
      setLocalMessages([...localMessages, newMessage]);
      setChatMessage("");
      console.log("Message sent:", chatMessage);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-4 h-full">
      <div className="flex-1 space-y-4">
        <Card className="aspect-video bg-black flex items-center justify-center overflow-hidden">
          <div className="text-center p-8">
            <div className="text-muted-foreground mb-2">
              YouTube Player Embed
            </div>
            <div className="text-sm text-muted-foreground">
              Video ID: {videoId}
            </div>
            {isLive && (
              <div className="mt-4">
                <LiveBadge />
              </div>
            )}
          </div>
        </Card>

        <div className="space-y-3">
          <div className="flex items-start justify-between gap-4">
            <h1 className="text-xl font-semibold flex-1" data-testid="text-player-title">
              {title}
            </h1>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" data-testid="button-like">
                <ThumbsUp className="h-4 w-4 mr-2" />
                {likes}
              </Button>
              <Button variant="outline" size="sm" data-testid="button-share">
                <Share2 className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon" data-testid="button-more">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10">
              <AvatarImage src={channelAvatar} alt={channelName} />
              <AvatarFallback>{channelName[0]}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="font-medium" data-testid="text-player-channel">
                {channelName}
              </div>
              <div className="text-sm text-muted-foreground" data-testid="text-player-views">
                {views} views
              </div>
            </div>
            <Button variant="default" data-testid="button-subscribe">
              Subscribe
            </Button>
          </div>
        </div>
      </div>

      <Card className="lg:w-96 flex flex-col h-[600px]">
        <div className="p-4 border-b flex items-center justify-between">
          <div className="font-semibold">
            {isLive ? "Live Chat" : "Comments"}
          </div>
          {isLive && (
            <LiveBadge />
          )}
        </div>

        <ScrollArea className="flex-1 p-4">
          <div className="space-y-4">
            {localMessages.map((msg) => (
              <div key={msg.id} className="flex gap-3" data-testid={`chat-message-${msg.id}`}>
                <Avatar className="h-8 w-8 flex-shrink-0">
                  <AvatarImage src={msg.avatar} alt={msg.username} />
                  <AvatarFallback>{msg.username[0]}</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-sm">{msg.username}</span>
                    <span className="text-xs text-muted-foreground">{msg.timestamp}</span>
                  </div>
                  <p className="text-sm break-words">{msg.message}</p>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>

        <div className="p-4 border-t space-y-2">
          <Textarea
            placeholder={isLive ? "Send a message..." : "Add a comment..."}
            value={chatMessage}
            onChange={(e) => setChatMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSendMessage();
              }
            }}
            className="resize-none min-h-[60px]"
            data-testid="input-chat-message"
          />
          <Button 
            onClick={handleSendMessage} 
            className="w-full"
            data-testid="button-send-message"
          >
            Send
          </Button>
        </div>
      </Card>
    </div>
  );
}
