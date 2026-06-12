import { ServiceAreaStats } from "./components/service-area-stats";
import { ServiceAreaVisual } from "./components/service-area-visual";

const ServiceArea = () => {
  return (
    <section
      id="expertise"
      className="py-32 bg-background relative overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <ServiceAreaStats />
          <ServiceAreaVisual />
        </div>
      </div>
    </section>
  );
};

export { ServiceArea };
