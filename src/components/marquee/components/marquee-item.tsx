interface MarqueeItemProps {
  text: string;
  showSeparator: boolean;
}

const MarqueeItem = ({ text, showSeparator }: MarqueeItemProps) => {
  return (
    <div className="flex items-center shrink-0">
      <span className="text-primary-foreground text-[1rem] font-black uppercase tracking-tighter inline-flex items-center">
        {text}
      </span>
      {showSeparator && (
        <span className="ml-6 w-2 h-2 bg-background rounded-full opacity-30" />
      )}
    </div>
  );
};

export { MarqueeItem };
