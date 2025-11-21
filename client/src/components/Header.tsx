import { Music2, Radio, Volume2 } from "lucide-react";
import { APP_TITLE, APP_LOGO } from "@/const";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border header-glow">
      <div className="container py-4">
        <div className="flex items-center justify-between">
          {/* Logo Section */}
          <div className="flex items-center gap-3">
            <div className="relative logo-container">
              <img 
                src={APP_LOGO} 
                alt={APP_TITLE}
                className="w-12 h-12 object-contain logo-spin"
              />
            </div>
            <div>
              <h1 className="text-2xl font-black vintage-glow text-accent title-shimmer">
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
