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
    label: "Global impact",
    value: "20+ countries",
    icon: <Globe className="w-8 h-8 text-primary" />,
  },
  {
    label: "People reached",
    value: "1M+",
    icon: <Users className="w-8 h-8 text-primary" />,
  },
  {
    label: "Annual growth",
    value: "300%",
    icon: <TrendingUp className="w-8 h-8 text-primary" />,
  },
  {
    label: "Revenue",
    value: "450M+ BRL",
    icon: <BarChart3 className="w-8 h-8 text-primary" />,
  },
];

const ServiceAreaStats = () => {
  return (
    <div>
      <h2 className="text-4xl md:text-6xl font-extrabold mb-8 leading-tight text-foreground normal-case">
        There is no magic, <br />
        <span className="text-primary">there is process.</span>
      </h2>
      <p className="text-muted-foreground text-lg mb-10 leading-relaxed font-light">
        We promote health and wellness worldwide through natural supplements. As
        a global reference in nutraceutical sales, we combine creativity and
        advanced technology to turn curiosity into loyalty.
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
