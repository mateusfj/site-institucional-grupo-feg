import React from "react";

interface ServiceAreaStatCardProps {
  icon: React.ReactNode;
  value: string;
  label: string;
}

const ServiceAreaStatCard = ({
  icon,
  value,
  label,
}: ServiceAreaStatCardProps) => {
  return (
    <div className="p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-colors group">
      <div className="mb-4 group-hover:scale-110 transition-transform inline-block">
        {icon}
      </div>
      <div className="text-2xl font-black text-foreground mb-1">{value}</div>
      <div className="text-muted-foreground text-sm font-normal uppercase tracking-wider">
        {label}
      </div>
    </div>
  );
};

export { ServiceAreaStatCard };
