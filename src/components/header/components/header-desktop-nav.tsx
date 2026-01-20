"use client";

import React from "react";

interface NavLink {
  name: string;
  href: string;
}

interface HeaderDesktopNavProps {
  links: NavLink[];
  onLinkClick: (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => void;
}

const HeaderDesktopNav = ({ links, onLinkClick }: HeaderDesktopNavProps) => {
  return (
    <nav className="hidden lg:flex gap-12 items-center text-[12px] font-normal uppercase tracking-[0.2em] text-foreground/70">
      {links.map((link) => (
        <a
          key={link.name}
          href={link.href}
          onClick={(event) => onLinkClick(event, link.href)}
          className="hover:text-primary transition-colors relative group py-2"
        >
          {link.name}
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
        </a>
      ))}
    </nav>
  );
};

export { HeaderDesktopNav };
