"use client";
import { scrollToSection } from "@/utils/functions/scrollToSection";
import { Menu, X } from "lucide-react";
import React, { useEffect, useState } from "react";
import { HeaderContactButton } from "./components/header-contact-button";
import { HeaderDesktopNav } from "./components/header-desktop-nav";
import { HeaderLogo } from "./components/header-logo";
import { HeaderMobileMenu } from "./components/header-mobile-menu";

const navLinks = [
  { name: "Início", href: "#" },
  { name: "Atuação", href: "#atuacao" },
  { name: "Sobre Nós", href: "#sobre" },
  { name: "Carreiras", href: "#vagas" },
];

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    event.preventDefault();
    setMobileMenuOpen(false);

    if (href === "#") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    scrollToSection(href);
  };

  const handleMobileContactClick = () => {
    setMobileMenuOpen(false);
    document
      .getElementById("contact-footer")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-60 transition-all duration-500 ease-in-out border-b border-transparent ${
          scrolled || mobileMenuOpen
            ? "glass py-4 shadow-xl"
            : "bg-transparent py-8"
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-6 flex justify-between items-center">
          <HeaderLogo
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          />

          <HeaderDesktopNav links={navLinks} onLinkClick={handleNavClick} />

          <div className="flex items-center gap-4">
            <HeaderContactButton scrolled={scrolled} />

            <button
              type="button"
              className="lg:hidden p-2 text-foreground"
              aria-label={
                mobileMenuOpen
                  ? "Fechar menu de navegação"
                  : "Abrir menu de navegação"
              }
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileMenuOpen((open) => !open)}
            >
              {mobileMenuOpen ? (
                <X className="w-8 h-8" />
              ) : (
                <Menu className="w-8 h-8" />
              )}
            </button>
          </div>
        </div>
      </header>

      <HeaderMobileMenu
        open={mobileMenuOpen}
        links={navLinks}
        onLinkClick={handleNavClick}
        onContactClick={handleMobileContactClick}
      />
    </>
  );
};

export { Header };
