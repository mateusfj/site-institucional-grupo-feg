import { Mail, MapPin, Phone } from "lucide-react";
import React from "react";

const FooterContact: React.FC = () => {
  return (
    <div>
      <h4 className="text-foreground font-black uppercase text-[11px] tracking-[0.25em] mb-8 flex items-center gap-2">
        <MapPin className="w-4 h-4 text-primary" /> Office & Contact
      </h4>
      <ul className="space-y-6 text-muted-foreground text-sm">
        <li className="flex flex-col gap-1">
          <span className="text-foreground text-xs font-bold uppercase tracking-wider">
            United States
          </span>
          <span className="leading-relaxed">
            8206 Louisiana Blvd NE STE A,
            <br />
            Albuquerque, NM 87113
          </span>
        </li>
        <li className="flex flex-col gap-1">
          <span className="text-foreground text-xs font-bold uppercase tracking-wider">
            EIN LLC
          </span>
          <span className="leading-relaxed">37-2231282</span>
        </li>
        <li className="flex flex-col gap-1">
          <span className="text-foreground text-xs font-bold uppercase tracking-wider">
            Communication
          </span>
          <a
            href="mailto:contact@grupofeg.com"
            className="hover:text-primary transition-colors flex items-center gap-2"
          >
            <Mail className="w-4 h-4" /> contact@grupofeg.com
          </a>
        </li>
        <li className="flex flex-col gap-1">
          <span className="text-foreground text-xs font-bold uppercase tracking-wider">
            Phone
          </span>
          <a
            href="tel:+447418316986"
            className="hover:text-primary transition-colors flex items-center gap-2"
          >
            <Phone className="w-4 h-4" /> +44 7 418316986
          </a>
        </li>
      </ul>
    </div>
  );
};

export { FooterContact };
