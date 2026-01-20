import { Careers } from "./careers/careers";
import { Footer } from "./footer/footer";
import { Founders } from "./founders/founders";
import { Header } from "./header/header";
import { Hero } from "./hero/hero";
import { Marquee } from "./marquee/marquee";
import { ServiceArea } from "./service-area/service-area";
import { Strategy } from "./strategy/strategy";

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
