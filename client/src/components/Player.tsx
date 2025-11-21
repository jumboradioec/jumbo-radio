import { Play, Pause, Volume2, SkipBack, SkipForward } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

interface PlayerProps {
  currentGenre?: string;
}

export default function Player({ currentGenre = "Dance" }: PlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(70);

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border">
      <div className="container py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Genre Info */}
          <div className="flex-1 min-w-0">
            <p className="text-xs text-muted-foreground">Reproduciendo</p>
            <h3 className="text-lg font-bold text-accent truncate">
              {currentGenre}
            </h3>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2">
            <Button
              size="icon"
              variant="ghost"
              className="hover:text-accent"
            >
              <SkipBack className="w-4 h-4" />
            </Button>

            <Button
              size="icon"
              className="bg-accent hover:bg-accent/80 text-background"
              onClick={() => setIsPlaying(!isPlaying)}
            >
              {isPlaying ? (
                <Pause className="w-4 h-4" />
              ) : (
                <Play className="w-4 h-4 ml-0.5" />
              )}
            </Button>

            <Button
              size="icon"
              variant="ghost"
              className="hover:text-accent"
            >
              <SkipForward className="w-4 h-4" />
            </Button>
          </div>

          {/* Volume Control */}
          <div className="hidden sm:flex items-center gap-2 flex-1 justify-end">
            <Volume2 className="w-4 h-4 text-muted-foreground" />
            <input
              type="range"
              min="0"
              max="100"
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              className="w-24 h-1 bg-border rounded-lg appearance-none cursor-pointer accent-accent"
            />
            <span className="text-xs text-muted-foreground w-8 text-right">
              {volume}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
