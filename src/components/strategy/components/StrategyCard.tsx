import React from "react";

export interface StrategyValue {
  title: string;
  desc: string;
  gradient: string;
  icon: React.ReactNode;
  index: number;
}

interface StrategyCardProps {
  value: StrategyValue;
}

const StrategyCard = ({ value }: StrategyCardProps) => {
  return (
    <div className="group p-10 rounded-4xl bg-card border border-border relative overflow-hidden transition-all duration-500 hover:-translate-y-2">
      <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/3 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />

      <div className="relative mb-8">
        <div
          className={`w-14 h-14 rounded-2xl bg-linear-to-br ${value.gradient} flex items-center justify-center text-black shadow-lg relative z-10 transition-transform group-hover:scale-110 duration-500`}
        >
          {value.icon}
        </div>
        <div className="absolute top-0 left-0 w-14 h-14 bg-primary/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>

      <h3 className="text-xl font-extrabold mb-4 text-foreground uppercase tracking-tight group-hover:text-primary transition-colors">
        {value.title}
      </h3>

      <p className="text-muted-foreground leading-relaxed font-normal text-sm md:text-base relative z-10">
        {value.desc}
      </p>

      <div className="absolute bottom-6 left-10 text-[40px] font-black text-foreground/5 pointer-events-none group-hover:text-primary/10 transition-colors">
        0{value.index + 1}
      </div>
    </div>
  );
};

export { StrategyCard };
