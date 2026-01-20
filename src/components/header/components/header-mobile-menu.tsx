"use client";

import React from "react";

interface NavLink {
  name: string;
  href: string;
}

interface HeaderMobileMenuProps {
  open: boolean;
  links: NavLink[];
  onLinkClick: (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => void;
  onContactClick: () => void;
}

const HeaderMobileMenu = ({
  open,
  links,
  onLinkClick,
  onContactClick,
}: HeaderMobileMenuProps) => {
  return (
    <div
      className={`fixed inset-0 z-55 bg-background/95 backdrop-blur-xl transition-transform duration-500 lg:hidden flex flex-col items-center justify-center ${
        open ? "translate-y-0" : "-translate-y-full"
      }`}
      id="mobile-menu"
      aria-hidden={!open}
    >
      <nav className="flex flex-col items-center gap-8 text-center">
        {links.map((link) => (
          <a
            key={link.name}
            href={link.href}
            onClick={(event) => onLinkClick(event, link.href)}
            className="text-3xl font-normal text-foreground uppercase tracking-widest hover:text-primary transition-colors"
          >
            {link.name}
          </a>
        ))}
        <button
          type="button"
          onClick={onContactClick}
          className="mt-4 bg-primary text-primary-foreground px-10 py-5 rounded-full font-extrabold uppercase text-xs tracking-widest shadow-2xl"
        >
          FALE CONOSCO
        </button>
      </nav>
    </div>
  );
};

export { HeaderMobileMenu };
