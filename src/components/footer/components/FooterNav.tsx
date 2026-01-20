import { ExternalLink, Zap } from "lucide-react";
import React from "react";

interface FooterNavProps {
  onScrollTop: (e: React.MouseEvent) => void;
}

const FooterNav: React.FC<FooterNavProps> = ({ onScrollTop }) => {
  return (
    <div>
      <h4 className="text-foreground font-black uppercase text-[11px] tracking-[0.25em] mb-8 flex items-center gap-2">
        <Zap className="w-4 h-4 text-primary" /> Ecossistema
      </h4>
      <ul className="space-y-4 text-muted-foreground text-sm font-medium">
        <li>
          <a
            href="#"
            onClick={onScrollTop}
            className="hover:text-foreground transition-colors flex items-center gap-2"
          >
            Início <span className="text-[10px] opacity-30">/01</span>
          </a>
        </li>
        <li>
          <a
            href="#atuacao"
            className="hover:text-foreground transition-colors flex items-center gap-2"
          >
            Atuação <span className="text-[10px] opacity-30">/02</span>
          </a>
        </li>
        <li>
          <a
            href="#sobre"
            className="hover:text-foreground transition-colors flex items-center gap-2"
          >
            Sobre Nós <span className="text-[10px] opacity-30">/03</span>
          </a>
        </li>
        <li>
          <a
            href="#vagas"
            className="hover:text-foreground transition-colors flex items-center gap-2"
          >
            Carreiras <span className="text-[10px] opacity-30">/04</span>
          </a>
        </li>
        <li>
          <a
            href="#"
            className="hover:text-primary transition-colors flex items-center gap-2 mt-6"
          >
            Política de Privacidade <ExternalLink className="w-3 h-3" />
          </a>
        </li>
      </ul>
    </div>
  );
};

export { FooterNav };
