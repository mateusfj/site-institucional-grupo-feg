import Image from "next/image";

export interface IFounder {
  name: string;
  role: string;
  desc: string;
  image: string;
}

interface FounderCardProps {
  founder: IFounder;
}

const FounderCard = ({ founder }: FounderCardProps) => {
  return (
    <div className="flex flex-col lg:flex-row gap-12 items-center p-4 group">
      <div className="relative w-full lg:w-[55%] aspect-4/5 shrink-0">
        <div className="absolute inset-0 border border-primary/30 translate-x-4 translate-y-4 rounded-[20px] group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-500" />

        <div
          className="relative w-full h-full bg-card overflow-hidden"
          style={{ clipPath: "url(#techMask)" }}
        >
          <div className="absolute inset-0 bg-linear-to-t from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
          <Image
            src={founder.image}
            alt={founder.name}
            className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 group-hover:brightness-110 group-hover:scale-110 transition-all duration-700 origin-bottom"
            fill
            loading="lazy"
            sizes="(min-width: 1024px) 55vw, 100vw"
          />
        </div>

        <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-primary -translate-x-2 -translate-y-2" />
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-primary translate-x-2 translate-y-2" />
      </div>

      <div className="w-full lg:w-[45%] pt-6 lg:pt-0">
        <div className="inline-block px-3 py-1 rounded-md bg-primary/10 text-primary text-[9px] font-black uppercase tracking-[0.2em] mb-4">
          Partner
        </div>
        <h3 className="text-3xl font-extrabold text-foreground mb-2 uppercase tracking-tight group-hover:text-primary transition-colors">
          {founder.name}
        </h3>
        <p className="text-primary/60 font-bold mb-6 uppercase text-[10px] tracking-[0.2em]">
          {founder.role}
        </p>
        <p className="text-muted-foreground leading-relaxed font-normal text-sm border-l-2 border-border pl-6">
          {founder.desc}
        </p>
      </div>
    </div>
  );
};

export { FounderCard };
