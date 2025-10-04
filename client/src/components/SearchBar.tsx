import { useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";

interface SearchBarProps {
  onSearch?: (query: string, filters: SearchFilters) => void;
}

interface SearchFilters {
  contentType: "all" | "live" | "videos";
  sortBy: "relevance" | "date" | "views";
  gameGenre: string[];
}

const gameGenres = [
  "FPS", "MOBA", "Battle Royale", "RPG", "Strategy", "Sports", "Racing"
];

export default function SearchBar({ onSearch }: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<SearchFilters>({
    contentType: "all",
    sortBy: "relevance",
    gameGenre: [],
  });

  const handleSearch = () => {
    onSearch?.(query, filters);
    console.log("Search triggered:", { query, filters });
  };

  const toggleGenre = (genre: string) => {
    setFilters(prev => ({
      ...prev,
      gameGenre: prev.gameGenre.includes(genre)
        ? prev.gameGenre.filter(g => g !== genre)
        : [...prev.gameGenre, genre]
    }));
  };

  const activeFilterCount = 
    (filters.contentType !== "all" ? 1 : 0) +
    (filters.sortBy !== "relevance" ? 1 : 0) +
    filters.gameGenre.length;

  return (
    <div className="flex gap-2 w-full max-w-2xl">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search games, channels, or videos..."
          className="pl-10"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          data-testid="input-search"
        />
      </div>
      
      <Popover>
        <PopoverTrigger asChild>
          <Button 
            variant="outline" 
            size="icon" 
            className="relative"
            data-testid="button-filters"
          >
            <SlidersHorizontal className="h-4 w-4" />
            {activeFilterCount > 0 && (
              <Badge 
                variant="destructive" 
                className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
              >
                {activeFilterCount}
              </Badge>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent align="end" className="w-80">
          <div className="space-y-4">
            <div>
              <Label className="text-sm font-semibold mb-2 block">Content Type</Label>
              <RadioGroup 
                value={filters.contentType} 
                onValueChange={(value) => setFilters(prev => ({ ...prev, contentType: value as any }))}
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="all" id="all" data-testid="radio-all" />
                  <Label htmlFor="all" className="cursor-pointer">All Content</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="live" id="live" data-testid="radio-live" />
                  <Label htmlFor="live" className="cursor-pointer">Live Streams Only</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="videos" id="videos" data-testid="radio-videos" />
                  <Label htmlFor="videos" className="cursor-pointer">Recorded Videos</Label>
                </div>
              </RadioGroup>
            </div>

            <Separator />

            <div>
              <Label className="text-sm font-semibold mb-2 block">Sort By</Label>
              <RadioGroup 
                value={filters.sortBy} 
                onValueChange={(value) => setFilters(prev => ({ ...prev, sortBy: value as any }))}
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="relevance" id="relevance" data-testid="radio-relevance" />
                  <Label htmlFor="relevance" className="cursor-pointer">Relevance</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="date" id="date" data-testid="radio-date" />
                  <Label htmlFor="date" className="cursor-pointer">Upload Date</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="views" id="views" data-testid="radio-views" />
                  <Label htmlFor="views" className="cursor-pointer">View Count</Label>
                </div>
              </RadioGroup>
            </div>

            <Separator />

            <div>
              <Label className="text-sm font-semibold mb-2 block">Game Genres</Label>
              <div className="flex flex-wrap gap-2">
                {gameGenres.map(genre => (
                  <Badge
                    key={genre}
                    variant={filters.gameGenre.includes(genre) ? "default" : "outline"}
                    className="cursor-pointer"
                    onClick={() => toggleGenre(genre)}
                    data-testid={`badge-genre-${genre.toLowerCase()}`}
                  >
                    {genre}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </PopoverContent>
      </Popover>
      
      <Button onClick={handleSearch} data-testid="button-search">
        Search
      </Button>
    </div>
  );
}
