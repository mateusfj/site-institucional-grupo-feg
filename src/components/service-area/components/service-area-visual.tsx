const ServiceAreaVisual = () => {
  return (
    <div className="relative flex justify-center items-center">
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none z-0"
        style={{ marginTop: "-80px" }}
      >
        <div className="w-[150%] h-[150%] opacity-50 scale-110">
          <svg
            viewBox="0 0 200 200"
            className="w-full h-full animate-[spin_80s_linear_infinite] text-primary"
          >
            <circle
              cx="100"
              cy="100"
              r="90"
              stroke="currentColor"
              strokeWidth="0.3"
              fill="none"
              strokeDasharray="8 12"
            />
            <circle
              cx="100"
              cy="100"
              r="75"
              stroke="currentColor"
              strokeWidth="0.1"
              fill="none"
            />
            <path
              d="M100,10 A90,90 0 0,1 190,100"
              stroke="currentColor"
              strokeWidth="1.5"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M10,100 A90,90 0 0,0 100,190"
              stroke="currentColor"
              strokeWidth="0.5"
              fill="none"
              strokeLinecap="round"
              opacity="0.5"
            />
          </svg>
        </div>
      </div>

      <div
        className="absolute inset-0 bg-primary/15 blur-[120px] rounded-full scale-100 animate-pulse pointer-events-none"
        style={{ marginTop: "-80px" }}
      />

      <img
        src="https://grupofeg.com/wp-content/uploads/2024/12/Mockups-suplementos-768x837-copiar.webp"
        alt="High Performance Nutraceuticals"
        className="relative z-10 w-full max-w-[460px] transition-transform hover:scale-105 duration-700 drop-shadow-[0_0_30px_rgba(204,255,0,0.1)]"
      />
    </div>
  );
};

export { ServiceAreaVisual };
