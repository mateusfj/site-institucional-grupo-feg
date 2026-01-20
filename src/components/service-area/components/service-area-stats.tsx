import { BarChart3, Globe, TrendingUp, Users } from "lucide-react";
import React from "react";
import { ServiceAreaStatCard } from "./service-area-stat-card";

interface StatItem {
  label: string;
  value: string;
  icon: React.ReactNode;
}

const stats: StatItem[] = [
  {
    label: "Impacto global",
    value: "20+ países",
    icon: <Globe className="w-8 h-8 text-primary" />,
  },
  {
    label: "Pessoas alcançadas",
    value: "1M+",
    icon: <Users className="w-8 h-8 text-primary" />,
  },
  {
    label: "Crescimento anual",
    value: "300%",
    icon: <TrendingUp className="w-8 h-8 text-primary" />,
  },
  {
    label: "Faturamento",
    value: "450M+ BRL",
    icon: <BarChart3 className="w-8 h-8 text-primary" />,
  },
];

const ServiceAreaStats = () => {
  return (
    <div>
      <h2 className="text-4xl md:text-6xl font-extrabold mb-8 leading-tight text-foreground normal-case">
        Não existe mágica, <br />
        <span className="text-primary">existe processo.</span>
      </h2>
      <p className="text-muted-foreground text-lg mb-10 leading-relaxed font-light">
        Promovemos saúde e bem-estar ao redor do mundo por meio de suplementos
        naturais. Somos referência global em vendas de nutracêuticos, unindo
        criatividade e tecnologia de ponta para transformar curiosidade em
        lealdade.
      </p>

      <div className="grid grid-cols-2 gap-8">
        {stats.map((stat) => (
          <ServiceAreaStatCard
            key={stat.label}
            icon={stat.icon}
            value={stat.value}
            label={stat.label}
          />
        ))}
      </div>
    </div>
  );
};

export { ServiceAreaStats };
