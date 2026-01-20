"use client";
import { scrollToSection } from "@/utils/functions/scrollToSection";

const HeroContent = () => {
  return (
    <div className="relative z-20 max-w-[1200px] mx-auto px-6 text-center">
      <h1 className="text-4xl md:text-[5rem] font-extrabold leading-[1.1] mb-8 tracking-tight text-foreground normal-case">
        Agência DRM de <br />
        <span className="text-gradient">Alto Desempenho</span>
      </h1>
      <p className="text-[1.1rem] md:text-[1.4rem] text-foreground/80 max-w-3xl mx-auto mb-14 leading-relaxed font-light">
        Conectamos o poder dos nutracêuticos à estratégia de resposta direta
        para gerar resultados exponenciais e promover a saúde em escala global.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center items-center">
        <button
          onClick={() => scrollToSection("#sobre")}
          className="w-full cursor-pointer sm:w-auto group relative bg-primary text-primary-foreground px-12 py-6 rounded-full font-extrabold uppercase text-[0.85rem] tracking-[0.2em] overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_0_40px_rgba(204,255,0,0.25)]"
        >
          <span className="relative z-10">SAIBA MAIS</span>
          <div className="absolute inset-0 bg-white/30 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
        </button>
        <button
          onClick={() => scrollToSection("#atuacao")}
          className="w-full cursor-pointer sm:w-auto group px-12 py-6 rounded-full font-bold uppercase text-[0.85rem] tracking-[0.2em] text-foreground border border-border hover:border-primary/50 hover:text-primary transition-all bg-white/5 backdrop-blur-sm"
        >
          NOSSA ATUAÇÃO
        </button>
      </div>
    </div>
  );
};

export { HeroContent };
