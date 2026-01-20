import { Eye, ShieldCheck, Target } from "lucide-react";
import { StrategyCard, type StrategyValue } from "./components/StrategyCard";
import { StrategyHeader } from "./components/StrategyHeader";

const values: Omit<StrategyValue, "index">[] = [
  {
    title: "Missão",
    desc: "Suplementos de alta qualidade combinados a estratégias inovadoras de DRM.",
    gradient: "from-primary to-[#99CC00]",
    icon: <Target className="w-6 h-6" />,
  },
  {
    title: "Visão",
    desc: "Ser a maior empresa de DRM liderada por brasileiros, alcançando US$ 50M em faturamento.",
    gradient: "from-zinc-100 to-zinc-400",
    icon: <Eye className="w-6 h-6" />,
  },
  {
    title: "Valores",
    desc: "Resultados, resiliência, inovação, respeito e lealdade acima de tudo.",
    gradient: "from-zinc-700 to-zinc-500",
    icon: <ShieldCheck className="w-6 h-6" />,
  },
];

const Strategy = () => {
  return (
    <section
      id="sobre"
      className="py-32 bg-background relative overflow-hidden"
    >
      <div className="absolute -left-20 -top-20 w-[400px] h-[400px] opacity-10 pointer-events-none">
        <svg viewBox="0 0 100 100" className="w-full h-full text-primary">
          <circle
            cx="50"
            cy="50"
            r="48"
            stroke="currentColor"
            strokeWidth="0.5"
            fill="none"
          />
          <path
            d="M50,2 A48,48 0 0,1 98,50"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="none"
          />
        </svg>
      </div>

      <div className="glow-spot glow-primary -top-40 right-1/4 w-[500px] h-[500px] opacity-20" />

      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        <StrategyHeader />

        <div className="grid md:grid-cols-3 gap-8">
          {values.map((item, index) => (
            <StrategyCard key={item.title} value={{ ...item, index }} />
          ))}
        </div>
      </div>
    </section>
  );
};

export { Strategy };
