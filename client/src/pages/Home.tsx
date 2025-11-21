import { useState } from "react";
import Header from "@/components/Header";
import Player from "@/components/Player";
import GenreCard from "@/components/GenreCard";
import EffectsControl from "@/components/EffectsControl";
import FloatingParticles from "@/components/FloatingParticles";
import {
  Music,
  Zap,
  Heart,
  Flame,
  Briefcase,
  Disc3,
  Radio,
  Waves,
} from "lucide-react";

const GENRES = [
  {
    name: "Dance",
    icon: <Waves className="w-8 h-8" />,
    description: "Ritmos electrónicos para moverte sin parar",
  },
  {
    name: "Trance",
    icon: <Zap className="w-8 h-8" />,
    description: "Melodías hipnóticas y progresivas",
  },
  {
    name: "Deep House",
    icon: <Music className="w-8 h-8" />,
    description: "Beats profundos y envolventes",
  },
  {
    name: "Hardcore",
    icon: <Flame className="w-8 h-8" />,
    description: "Energía pura y adrenalina sin límites",
  },
  {
    name: "Office",
    icon: <Briefcase className="w-8 h-8" />,
    description: "Música para concentrarse y trabajar",
  },
  {
    name: "Retro",
    icon: <Disc3 className="w-8 h-8" />,
    description: "Clásicos nostálgicos de otras épocas",
  },
  {
    name: "Bachata",
    icon: <Heart className="w-8 h-8" />,
    description: "Romántica y sensual",
  },
  {
    name: "Salsa",
    icon: <Zap className="w-8 h-8" />,
    description: "Ritmo latino para bailar",
  },
  {
    name: "Romance",
    icon: <Heart className="w-8 h-8" />,
    description: "Baladas y canciones del corazón",
  },
  {
    name: "Spain",
    icon: <Music className="w-8 h-8" />,
    description: "Lo mejor de la música española",
  },
];

export default function Home() {
  const [selectedGenre, setSelectedGenre] = useState("Dance");

  return (
    <div className="min-h-screen bg-background text-foreground relative">
      <FloatingParticles />
      <Header />

      {/* Hero Section */}
      <section className="relative py-12 md:py-20 overflow-hidden hero-background">
        <div className="container">
          <div className="text-center mb-12 fade-in">
            <h2 className="text-4xl md:text-5xl font-black mb-4 vintage-glow text-gradient">
              Tu Radio Online
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Disfruta de 10 géneros musicales diferentes, 24 horas al día, 7 días
              a la semana. Desde Dance hasta Salsa, encuentra tu ritmo perfecto.
            </p>
          </div>

          {/* Featured Genre */}
          <div className="bg-gradient-to-br from-card to-card/50 border border-border rounded-2xl p-8 md:p-12 mb-12 glow-border fade-in">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-1">
                <h3 className="text-3xl font-bold text-accent mb-3 text-gradient">
                  {selectedGenre}
                </h3>
                <p className="text-foreground mb-6">
                  Sumérgete en los mejores beats y ritmos de {selectedGenre}.
                  Selecciona un género para comenzar a escuchar.
                </p>
                <button className="bg-accent hover:bg-accent/80 text-background font-bold py-3 px-8 rounded-lg transition-all btn-glow">
                  Escuchar Ahora
                </button>
              </div>
              <div className="w-32 h-32 md:w-40 md:h-40 bg-accent/20 rounded-full flex items-center justify-center border-2 border-accent pulse-glow float-animation">
                <Music className="w-16 h-16 md:w-20 md:h-20 text-accent" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Genres Grid */}
      <section className="py-12 md:py-20">
        <div className="container">
          <h2 className="text-3xl font-bold mb-12 text-center">
            Nuestros Géneros
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 md:gap-6">
            {GENRES.map((genre, index) => (
              <div
                key={genre.name}
                onClick={() => setSelectedGenre(genre.name)}
                className="cursor-pointer stagger-item"
              >
                <GenreCard
                  name={genre.name}
                  icon={genre.icon}
                  description={genre.description}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 md:py-20 bg-card/30 border-y border-border">
        <div className="container">
          <h2 className="text-3xl font-bold mb-12 text-center text-gradient fade-in">
            ¿Por qué JUMBO RADIO?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center stagger-item">
              <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-accent/50 feature-icon pulse-glow">
                <Radio className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-bold mb-2">Transmisión 24/7</h3>
              <p className="text-muted-foreground">
                Música sin interrupciones, en cualquier momento del día
              </p>
            </div>
            <div className="text-center stagger-item">
              <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-accent/50 feature-icon pulse-glow">
                <Music className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-bold mb-2">10 Géneros</h3>
              <p className="text-muted-foreground">
                Variedad de estilos para todos los gustos musicales
              </p>
            </div>
            <div className="text-center stagger-item">
              <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-accent/50 feature-icon pulse-glow">
                <Zap className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-bold mb-2">Calidad Premium</h3>
              <p className="text-muted-foreground">
                Sonido cristalino y experiencia sin publicidad
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t border-border py-8">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="font-bold mb-4 text-accent">JUMBO RADIO</h4>
              <p className="text-sm text-muted-foreground">
                La mejor experiencia de radio en línea con géneros para todos.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Géneros</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>Dance • Trance • Deep House</li>
                <li>Hardcore • Office • Retro</li>
                <li>Bachata • Salsa • Romance</li>
                <li>Spain</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contacto</h4>
              <p className="text-sm text-muted-foreground">
                Email: info@jumboradio.com
              </p>
              <p className="text-sm text-muted-foreground">
                Síguenos en redes sociales
              </p>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>© 2024 JUMBO RADIO. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>

      {/* Player */}
      <Player currentGenre={selectedGenre} />

      {/* Effects Control */}
      <EffectsControl />

      {/* Spacing for fixed player */}
      <div className="h-24" />
    </div>
  );
}
