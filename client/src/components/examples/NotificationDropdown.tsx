import NotificationDropdown from '../NotificationDropdown';

export default function NotificationDropdownExample() {
  const mockNotifications = [
    {
      id: "1",
      type: "live" as const,
      channelName: "ProGamer",
      message: "Started streaming Valorant",
      time: "5 minutes ago",
      unread: true,
    },
    {
      id: "2",
      type: "upload" as const,
      channelName: "GameMaster",
      message: "Uploaded: Best Gaming Moments 2024",
      time: "2 hours ago",
      unread: true,
    },
    {
      id: "3",
      type: "community" as const,
      channelName: "EsportsDaily",
      message: "Posted a new community update",
      time: "1 day ago",
      unread: false,
    },
  ];

  return <NotificationDropdown notifications={mockNotifications} />;
}
