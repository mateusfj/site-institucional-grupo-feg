import { ExternalLink, Zap } from "lucide-react";
import React from "react";

interface FooterNavProps {
  onScrollTop: (e: React.MouseEvent) => void;
}

const FooterNav: React.FC<FooterNavProps> = ({ onScrollTop }) => {
  return (
    <div>
      <h4 className="text-foreground font-black uppercase text-[11px] tracking-[0.25em] mb-8 flex items-center gap-2">
        <Zap className="w-4 h-4 text-primary" /> Ecosystem
      </h4>
      <ul className="space-y-4 text-muted-foreground text-sm font-medium">
        <li>
          <a
            href="#"
            onClick={onScrollTop}
            className="hover:text-foreground transition-colors flex items-center gap-2"
          >
            Home <span className="text-[10px] opacity-30">/01</span>
          </a>
        </li>
        <li>
          <a
            href="#expertise"
            className="hover:text-foreground transition-colors flex items-center gap-2"
          >
            Expertise <span className="text-[10px] opacity-30">/02</span>
          </a>
        </li>
        <li>
          <a
            href="#about"
            className="hover:text-foreground transition-colors flex items-center gap-2"
          >
            About <span className="text-[10px] opacity-30">/03</span>
          </a>
        </li>
        <li>
          <a
            href="#leadership"
            className="hover:text-foreground transition-colors flex items-center gap-2"
          >
            Leadership <span className="text-[10px] opacity-30">/04</span>
          </a>
        </li>
        <li>
          <a
            href="/privacy-policy"
            className="hover:text-primary transition-colors flex items-center gap-2 mt-6"
          >
            Privacy Policy <ExternalLink className="w-3 h-3" />
          </a>
        </li>
        <li>
          <a
            href="/terms-and-conditions"
            className="hover:text-primary transition-colors flex items-center gap-2"
          >
            Terms and Conditions <ExternalLink className="w-3 h-3" />
          </a>
        </li>
      </ul>
    </div>
  );
};

export { FooterNav };
