
import React from 'react';

interface SkillBadgeProps {
  skill: string;
}

export const SkillBadge: React.FC<SkillBadgeProps> = ({ skill }) => {
  return (
    <span className="bg-blue-100 text-primary text-sm font-semibold px-3 py-1 rounded-full">
      {skill}
    </span>
  );
};
