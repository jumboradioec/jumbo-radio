import { Music } from "lucide-react";

interface GenreCardProps {
  name: string;
  icon?: React.ReactNode;
  description?: string;
}

export default function GenreCard({ name, icon, description }: GenreCardProps) {
  return (
    <div className="genre-card bg-card border border-border rounded-lg p-6 cursor-pointer hover:bg-accent/10">
      <div className="flex items-center gap-4 mb-4">
        <div className="text-accent text-3xl">
          {icon || <Music className="w-8 h-8" />}
        </div>
        <h3 className="text-xl font-bold text-foreground">{name}</h3>
      </div>
      {description && (
        <p className="text-sm text-muted-foreground">{description}</p>
      )}
      <div className="mt-4 pt-4 border-t border-border/50">
        <button className="text-accent text-sm font-semibold hover:text-accent/80 transition-colors">
          Escuchar →
        </button>
      </div>
    </div>
  );
}
