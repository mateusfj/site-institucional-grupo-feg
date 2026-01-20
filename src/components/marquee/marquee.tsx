import { MarqueeItem } from "./components/marquee-item";

const Marquee = () => {
  const items = [
    "MARKETING DE RESPOSTA DIRETA",
    "IMPACTO GLOBAL",
    "SAÚDE & TECNOLOGIA",
    "FOCO EM PERFORMANCE",
  ];

  const duplicatedItems = [...items, ...items, ...items];

  return (
    <div className="bg-primary py-6 border-y-2 border-border relative z-20 overflow-hidden">
      <div className="flex justify-center items-center gap-x-6 whitespace-nowrap px-4">
        {duplicatedItems.map((item, index) => (
          <MarqueeItem
            key={index}
            text={item}
            showSeparator={index < duplicatedItems.length - 1}
          />
        ))}
      </div>
    </div>
  );
};

export { Marquee };
