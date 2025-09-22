
import React from 'react';
import type { Project } from '../types';

export const ProjectCard: React.FC<Project> = ({ title, description }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 transition-transform duration-300 hover:scale-105 hover:shadow-lg">
      <h3 className="text-xl font-bold text-primary mb-2">{title}</h3>
      <p className="text-text-secondary leading-relaxed">{description}</p>
    </div>
  );
};
