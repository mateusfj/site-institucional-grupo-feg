"use client";

import { scrollToSection } from "@/utils/functions/scrollToSection";

interface HeaderContactButtonProps {
  scrolled: boolean;
}

const HeaderContactButton = ({ scrolled }: HeaderContactButtonProps) => {
  return (
    <button
      type="button"
      onClick={() => scrollToSection("#contact-footer")}
      className={`cursor-pointer hidden md:block relative overflow-hidden px-10 py-3.5 rounded-full font-extrabold uppercase text-[11px] tracking-widest transition-all active:scale-95 shadow-lg border ${
        scrolled
          ? "bg-primary text-primary-foreground border-primary"
          : "bg-foreground/5 border-foreground/10 text-primary hover:bg-primary hover:text-primary-foreground hover:border-primary"
      }`}
    >
      FALE CONOSCO
    </button>
  );
};

export { HeaderContactButton };
