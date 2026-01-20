import dynamic from "next/dynamic";
import { Footer } from "./footer/footer";
import { Header } from "./header/header";
import { Hero } from "./hero/hero";

const Marquee = dynamic(() =>
  import("./marquee/marquee").then((mod) => mod.Marquee),
);

const ServiceArea = dynamic(() =>
  import("./service-area/service-area").then((mod) => mod.ServiceArea),
);

const Strategy = dynamic(() =>
  import("./strategy/strategy").then((mod) => mod.Strategy),
);

const Founders = dynamic(() =>
  import("./founders/founders").then((mod) => mod.Founders),
);

const Careers = dynamic(() =>
  import("./careers/careers").then((mod) => mod.Careers),
);

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <Header />
      <main className="relative z-10">
        <Hero />
        <Marquee />
        <ServiceArea />
        <Strategy />
        <Founders />
        <Careers />
      </main>
      <Footer />
    </div>
  );
};

export { LandingPage };
