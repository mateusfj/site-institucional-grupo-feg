"use client";
import { scrollToSection } from "@/utils/functions/scrollToSection";
import { ChevronDown } from "lucide-react";

const HeroScrollIndicator = () => {
  return (
    <div
      className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer z-20"
      onClick={() => scrollToSection("#expertise")}
    >
      <div className="w-10 h-10 rounded-full border-2 border-primary/10 flex justify-center p-2">
        <ChevronDown className="text-primary w-6 h-6 opacity-60" />
      </div>
    </div>
  );
};

export { HeroScrollIndicator };
