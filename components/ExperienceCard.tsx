
import React from 'react';
import type { Experience } from '../types';
import { CheckCircleIcon } from './icons';

export const ExperienceCard: React.FC<Experience> = ({ role, company, location, period, points }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 transition-shadow duration-300 hover:shadow-xl">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-xl font-bold text-primary">{role}</h3>
          <p className="font-semibold text-text-secondary">{company} - <span className="font-normal">{location}</span></p>
        </div>
        <span className="text-sm text-gray-500 font-medium whitespace-nowrap pt-1">{period}</span>
      </div>
      <ul className="mt-4 space-y-2">
        {points.map((point, index) => (
          <li key={index} className="flex items-start">
            <span className="text-blue-500 mt-1 mr-3 flex-shrink-0"><CheckCircleIcon/></span>
            <span className="text-text-secondary">{point}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};
