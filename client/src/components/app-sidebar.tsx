import { Home, TrendingUp, Heart, Library, Gamepad2, Radio } from "lucide-react";
import { Link, useLocation } from "wouter";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

const menuItems = [
  {
    title: "Home",
    url: "/",
    icon: Home,
  },
  {
    title: "Trending",
    url: "/trending",
    icon: TrendingUp,
  },
  {
    title: "Live",
    url: "/live",
    icon: Radio,
  },
  {
    title: "Subscriptions",
    url: "/subscriptions",
    icon: Heart,
  },
  {
    title: "Library",
    url: "/library",
    icon: Library,
  },
];

const gameCategories = [
  { title: "Valorant", url: "/games/valorant" },
  { title: "League of Legends", url: "/games/lol" },
  { title: "Fortnite", url: "/games/fortnite" },
  { title: "Minecraft", url: "/games/minecraft" },
  { title: "CS:GO", url: "/games/csgo" },
];

export function AppSidebar() {
  const [location] = useLocation();

  return (
    <Sidebar className="border-r-2">
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-primary font-bold text-2xl flex items-center gap-3 py-6">
            <Gamepad2 className="h-7 w-7" />
            T6V Gaming
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-2">
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton 
                    asChild 
                    isActive={location === item.url}
                    className="h-14 text-lg"
                  >
                    <Link href={item.url} data-testid={`link-${item.title.toLowerCase()}`}>
                      <item.icon className="h-6 w-6" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className="text-xl">Game Categories</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-2">
              {gameCategories.map((game) => (
                <SidebarMenuItem key={game.title}>
                  <SidebarMenuButton 
                    asChild 
                    isActive={location === game.url}
                    className="h-12 text-base"
                  >
                    <Link href={game.url} data-testid={`link-game-${game.title.toLowerCase().replace(/\s+/g, '-')}`}>
                      <span>{game.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
