import { FounderCard, type IFounder } from "./components/FounderCard";
import { FoundersHeader } from "./components/FoundersHeader";
import { FoundersQuote } from "./components/FoundersQuote";

const founders: IFounder[] = [
  {
    name: "Felipe Ferreira",
    role: "CEO & Copy Chief",
    desc: "DRM specialist with a background in Mechatronics Engineering from USP and experience in the financial market.",
    image: "https://grupofeg.com/wp-content/uploads/2024/12/FGDFGDF.png",
  },
  {
    name: "Guilherme Ferreira",
    role: "Head of Media Buying",
    desc: "Paid traffic strategist with a background in Economics from Insper, focused on scale and efficiency.",
    image:
      "https://grupofeg.com/wp-content/uploads/2025/01/Guilherme-Ferreira.png",
  },
];

const Founders = () => {
  return (
    <section
      id="leadership"
      className="py-32 bg-background relative overflow-hidden"
    >
      <svg width="0" height="0" className="absolute">
        <defs>
          <clipPath id="techMask" clipPathUnits="objectBoundingBox">
            <path d="M0,0.1 L0.1,0 L0.9,0 L1,0.1 L1,0.9 L0.9,1 L0.2,1 L0,0.8 Z" />
          </clipPath>
        </defs>
      </svg>

      <div className="glow-spot glow-secondary bottom-0 right-0 w-[600px] h-[600px] opacity-10" />

      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        <FoundersHeader />

        <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-16">
          {founders.map((founder) => (
            <FounderCard key={founder.name} founder={founder} />
          ))}
        </div>

        <FoundersQuote />
      </div>
    </section>
  );
};

export { Founders };
