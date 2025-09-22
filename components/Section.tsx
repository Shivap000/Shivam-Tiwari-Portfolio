
import React from 'react';

interface SectionProps {
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}

export const Section: React.FC<SectionProps> = ({ title, icon, children }) => {
  return (
    <section className="mb-10">
      <div className="flex items-center mb-4">
        {icon && <span className="text-accent">{icon}</span>}
        <h2 className={`text-2xl font-bold text-dark ${icon ? 'ml-3' : ''}`}>{title}</h2>
      </div>
      <div className="pl-0">{children}</div>
    </section>
  );
};
