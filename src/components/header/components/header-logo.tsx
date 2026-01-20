"use client";

interface HeaderLogoProps {
  onClick: () => void;
}

const HeaderLogo = ({ onClick }: HeaderLogoProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center gap-3 group cursor-pointer"
      aria-label="Voltar para o início"
    >
      <div className="w-10 h-10 md:w-12 md:h-12 bg-transparent rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform overflow-hidden p-1 relative">
        <div className="absolute inset-0 bg-primary/10 blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
        <img
          src="https://grupofeg.com/wp-content/uploads/2024/12/Camada_1.svg"
          alt="Logo Icon"
          className="w-full h-full object-contain relative z-10"
        />
      </div>
      <span className="text-xl md:text-2xl font-bold tracking-tighter uppercase font-heading">
        FEG<span className="text-primary">GROUP</span>
      </span>
    </button>
  );
};

export { HeaderLogo };
