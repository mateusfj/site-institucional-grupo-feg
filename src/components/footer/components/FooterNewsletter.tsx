import { Send, ShieldCheck } from "lucide-react";
import React from "react";

const FooterNewsletter: React.FC = () => {
  return (
    <div className="space-y-10">
      <div>
        <h4 className="text-foreground font-black uppercase text-[11px] tracking-[0.25em] mb-6">
          Insights Semanais
        </h4>
        <div className="flex bg-card rounded-xl p-1.5 border border-border focus-within:border-primary transition-all group">
          <label htmlFor="footer-email" className="sr-only">
            Cadastre seu e-mail profissional para receber insights semanais
          </label>
          <input
            id="footer-email"
            type="email"
            className="bg-transparent border-none outline-none px-4 flex-1 text-xs text-foreground placeholder:text-muted-foreground"
            placeholder="Seu e-mail profissional"
          />
          <button
            className="bg-primary text-primary-foreground w-10 h-10 rounded-lg flex items-center justify-center transition-transform shrink-0"
            type="submit"
            aria-label="Cadastrar e-mail na newsletter"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="pt-6 border-t border-border">
        <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/2 border border-border">
          <ShieldCheck className="w-10 h-10 text-primary opacity-50" />
          <div>
            <p className="text-foreground text-[10px] font-black uppercase tracking-[0.15em]">
              Empresa Verificada
            </p>
            <p className="text-muted-foreground text-[9px] font-medium leading-none mt-1">
              Pronta para Compliance GDPR & ISO
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export { FooterNewsletter };
