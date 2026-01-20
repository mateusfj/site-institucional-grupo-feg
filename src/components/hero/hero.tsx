import { HeroBackground } from "./components/hero-background";
import { HeroBadge } from "./components/hero-badge";
import { HeroContent } from "./components/hero-content";
import { HeroScrollIndicator } from "./components/hero-scroll-indicator";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 bg-background">
      <HeroBackground />

      <div className="relative z-20 max-w-[1200px] mx-auto px-6 text-center">
        <HeroBadge />
        <HeroContent />
      </div>

      <HeroScrollIndicator />
    </section>
  );
};

export { Hero };
