const FoundersQuote = () => {
  return (
    <div className="mt-28 p-1 relative">
      <div className="absolute inset-0 bg-linear-to-r from-transparent via-primary/10 to-transparent blur-xl" />
      <div className="relative glass p-16 rounded-[40px] text-center border border-border">
        <div className="mb-6 inline-block opacity-20">
          <svg
            width="40"
            height="40"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-primary"
          >
            <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 2.5 1 4 3 5" />
            <path d="M14 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 2.5 1 4 3 5" />
          </svg>
        </div>
        <p className="text-2xl md:text-3xl font-extrabold leading-tight max-w-4xl mx-auto text-foreground tracking-tight normal-case">
          &quot;We revolutionize the market by turning offers into major
          businesses through data and applied creativity.&quot;
        </p>
      </div>
    </div>
  );
};

export { FoundersQuote };
