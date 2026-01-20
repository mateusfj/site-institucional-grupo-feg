import { Instagram, Linkedin } from "lucide-react";
import Image from "next/image";
import React from "react";

interface FooterBrandProps {
  onScrollTop: (e: React.MouseEvent) => void;
}

const FooterBrand: React.FC<FooterBrandProps> = ({ onScrollTop }) => {
  return (
    <div className="space-y-8">
      <div>
        <button
          type="button"
          className="flex items-center gap-2 mb-6 text-foreground cursor-pointer"
          onClick={onScrollTop}
        >
          <div className="w-9 h-9 bg-transparent flex items-center justify-center p-0">
            <Image
              src="https://grupofeg.com/wp-content/uploads/2024/12/Camada_1.svg"
              alt="Logotipo FEG Group"
              className="w-full h-full object-contain"
              width={36}
              height={36}
            />
          </div>
          <span className="text-2xl font-black tracking-tighter uppercase">
            FEG<span className="text-primary">GROUP</span>
          </span>
        </button>
        <p className="text-muted-foreground text-sm leading-relaxed mb-8 pr-4">
          Líderes globais em Direct Response Marketing e nutracêuticos.
          Transformamos ofertas de alto valor em negócios exponenciais e
          sustentáveis.
        </p>
      </div>

      <div className="space-y-4">
        <h4 className="text-foreground font-black uppercase text-[10px] tracking-[0.2em]">
          Conecte-se conosco
        </h4>
        <div className="flex gap-4">
          <a
            href="#"
            aria-label="LinkedIn da FEG Group"
            className="w-11 h-11 rounded-xl glass flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all border border-border hover:-translate-y-1"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a
            href="#"
            aria-label="Instagram da FEG Group"
            className="w-11 h-11 rounded-xl glass flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all border border-border hover:-translate-y-1"
          >
            <Instagram className="w-5 h-5" />
          </a>
        </div>
      </div>
    </div>
  );
};

export { FooterBrand };
