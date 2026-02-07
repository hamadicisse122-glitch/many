import { ChevronDown } from "lucide-react";

interface HeroProps {
  heroImage: string;
}

export function Hero({ heroImage }: HeroProps) {
  const scrollToMenu = () => {
    document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative h-[60vh] md:h-[70vh] overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      {/* Gradient Overlay */}
      <div 
        className="absolute inset-0"
        style={{ background: "var(--gradient-hero)" }}
      />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 animate-fade-in-up">
          Savourez le meilleur
          <br />
          <span className="text-gradient">Fast Food</span>
        </h2>
        <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          Rapide, bon et abordable. Découvrez nos délicieux sandwichs, tacos et box poulet !
        </p>
        <button
          onClick={scrollToMenu}
          className="btn-primary text-lg animate-fade-in-up"
          style={{ animationDelay: "0.4s" }}
        >
          Voir le Menu
        </button>

        {/* Scroll Indicator */}
        <button
          onClick={scrollToMenu}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/80 hover:text-white transition-colors animate-bounce"
        >
          <ChevronDown className="w-8 h-8" />
        </button>
      </div>
    </section>
  );
}
