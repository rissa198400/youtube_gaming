import GameCategoryCard from '../GameCategoryCard';

export default function GameCategoryCardExample() {
  return (
    <div className="w-full max-w-xs">
      <GameCategoryCard
        id="valorant"
        name="Valorant"
        thumbnail="https://images.unsplash.com/photo-1542751371-adc38448a05e?w=300&h=400&fit=crop"
        viewerCount="2.4M"
        liveStreamCount={1250}
      />
    </div>
  );
}
