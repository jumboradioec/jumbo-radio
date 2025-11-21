import { useState } from "react";
import { Sliders, RotateCcw } from "lucide-react";

interface EffectsControlProps {
  onBrightnessChange?: (value: number) => void;
  onSaturationChange?: (value: number) => void;
  onAnimationSpeedChange?: (value: number) => void;
}

export default function EffectsControl({
  onBrightnessChange,
  onSaturationChange,
  onAnimationSpeedChange,
}: EffectsControlProps) {
  const [brightness, setBrightness] = useState(100);
  const [saturation, setSaturation] = useState(100);
  const [animationSpeed, setAnimationSpeed] = useState(100);
  const [isOpen, setIsOpen] = useState(false);

  const handleBrightnessChange = (value: number) => {
    setBrightness(value);
    onBrightnessChange?.(value);
    document.documentElement.style.filter = `brightness(${value}%) saturate(${saturation}%)`;
  };

  const handleSaturationChange = (value: number) => {
    setSaturation(value);
    onSaturationChange?.(value);
    document.documentElement.style.filter = `brightness(${brightness}%) saturate(${value}%)`;
  };

  const handleAnimationSpeedChange = (value: number) => {
    setAnimationSpeed(value);
    onAnimationSpeedChange?.(value);
    const speed = value / 100;
    document.documentElement.style.setProperty("--animation-speed", `${speed}`);
  };

  const handleReset = () => {
    setBrightness(100);
    setSaturation(100);
    setAnimationSpeed(100);
    document.documentElement.style.filter = "brightness(100%) saturate(100%)";
    document.documentElement.style.setProperty("--animation-speed", "1");
  };

  return (
    <div className="fixed bottom-32 right-4 z-40">
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-accent hover:bg-accent/80 text-background rounded-full p-3 shadow-lg transition-all hover:shadow-xl mb-2"
      >
        <Sliders className="w-5 h-5" />
      </button>

      {/* Controls Panel */}
      {isOpen && (
        <div className="bg-card border border-border rounded-lg p-4 shadow-xl mb-2 w-64 space-y-4 animate-in fade-in slide-in-from-bottom-2">
          {/* Brightness Control */}
          <div>
            <label className="text-sm font-semibold text-foreground mb-2 block">
              Brillo: {brightness}%
            </label>
            <input
              type="range"
              min="50"
              max="150"
              value={brightness}
              onChange={(e) => handleBrightnessChange(Number(e.target.value))}
              className="w-full h-2 bg-border rounded-lg appearance-none cursor-pointer accent-accent"
            />
          </div>

          {/* Saturation Control */}
          <div>
            <label className="text-sm font-semibold text-foreground mb-2 block">
              Saturación: {saturation}%
            </label>
            <input
              type="range"
              min="0"
              max="200"
              value={saturation}
              onChange={(e) => handleSaturationChange(Number(e.target.value))}
              className="w-full h-2 bg-border rounded-lg appearance-none cursor-pointer accent-accent"
            />
          </div>

          {/* Animation Speed Control */}
          <div>
            <label className="text-sm font-semibold text-foreground mb-2 block">
              Velocidad: {animationSpeed}%
            </label>
            <input
              type="range"
              min="25"
              max="200"
              value={animationSpeed}
              onChange={(e) => handleAnimationSpeedChange(Number(e.target.value))}
              className="w-full h-2 bg-border rounded-lg appearance-none cursor-pointer accent-accent"
            />
          </div>

          {/* Reset Button */}
          <button
            onClick={handleReset}
            className="w-full bg-secondary hover:bg-secondary/80 text-foreground font-semibold py-2 px-3 rounded-lg transition-all flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            Reiniciar
          </button>
        </div>
      )}
    </div>
  );
}
