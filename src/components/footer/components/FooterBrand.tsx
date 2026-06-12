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
              alt="FEG Group logo"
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
          Global leaders in Direct Response Marketing and nutraceuticals. We
          transform high-value offers into exponential, sustainable businesses.
        </p>
      </div>
    </div>
  );
};

export { FooterBrand };
