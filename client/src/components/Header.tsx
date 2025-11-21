import { Music2, Radio, Volume2 } from "lucide-react";
import { APP_TITLE } from "@/const";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
      <div className="container py-4">
        <div className="flex items-center justify-between">
          {/* Logo Section */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <Radio className="w-8 h-8 text-accent pulse-glow" />
              <Music2 className="w-4 h-4 text-accent absolute -bottom-1 -right-1" />
            </div>
            <div>
              <h1 className="text-2xl font-black vintage-glow text-accent">
                {APP_TITLE}
              </h1>
              <p className="text-xs text-muted-foreground">
                Música en Vivo 24/7
              </p>
            </div>
          </div>

          {/* Now Playing Indicator */}
          <div className="hidden md:flex items-center gap-2 bg-card border border-border rounded-full px-4 py-2">
            <Volume2 className="w-4 h-4 text-accent animate-pulse" />
            <span className="text-sm text-foreground">En Vivo</span>
          </div>
        </div>
      </div>
    </header>
  );
}
