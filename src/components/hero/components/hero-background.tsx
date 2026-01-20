const HeroBackground = () => {
  return (
    <div className="absolute inset-0 z-0">
      <div className="absolute inset-0 z-10" />
      <img
        src="/images/hero-bg.png"
        alt="Gym high performance background"
        className="w-full h-full object-cover scale-105 animate-[pulse_15s_infinite]"
      />
    </div>
  );
};

export { HeroBackground };
