"use client";
import React from "react";
import { FooterBrand } from "./components/FooterBrand";
import { FooterContact } from "./components/FooterContact";
import { FooterNav } from "./components/FooterNav";
import { FooterNewsletter } from "./components/FooterNewsletter";

const Footer = () => {
  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="contact-footer"
      className="bg-background pt-24 pb-12 border-t border-border relative overflow-hidden"
    >
      <div className="absolute -right-40 -bottom-40 w-[600px] h-[600px] opacity-[0.03] pointer-events-none">
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full animate-[spin_120s_linear_infinite] text-primary"
        >
          <circle
            cx="50"
            cy="50"
            r="45"
            stroke="currentColor"
            strokeWidth="1"
            fill="none"
          />
          <circle
            cx="50"
            cy="50"
            r="35"
            stroke="currentColor"
            strokeWidth="0.5"
            fill="none"
            strokeDasharray="5 5"
          />
          <path
            d="M50,5 A45,45 0 0,1 95,50"
            stroke="currentColor"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <FooterBrand onScrollTop={scrollToTop} />
          <FooterNav onScrollTop={scrollToTop} />
          <FooterContact />
          <FooterNewsletter />
        </div>

        <div className="border-t border-border pt-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-muted-foreground text-[10px] font-black uppercase tracking-[0.3em]">
            FEG GROUP HOLDING © | EST. 2024
          </p>
        </div>
      </div>
    </footer>
  );
};

export { Footer };
