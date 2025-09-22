
import React from 'react';
import type { Experience, Education } from '../types';
import { BriefcaseIcon, AcademicCapIcon } from './icons';

interface TimelineProps {
  experiences: Experience[];
  education: Education;
}

export const Timeline: React.FC<TimelineProps> = ({ experiences, education }) => {
  const timelineItems = [
    ...experiences.map(exp => ({
      type: 'work' as const,
      title: exp.role,
      subtitle: exp.company,
      date: `${exp.startDate} - ${exp.endDate}`,
      icon: <BriefcaseIcon />,
    })),
    {
      type: 'education' as const,
      title: education.degree,
      subtitle: education.institution,
      date: `Graduated ${education.endDate}`,
      icon: <AcademicCapIcon />,
    },
  ].sort((a, b) => {
    const dateA = a.date.includes('Present') ? new Date() : new Date(a.date.split(' - ')[1] || a.date.split(' ')[1]);
    const dateB = b.date.includes('Present') ? new Date() : new Date(b.date.split(' - ')[1] || b.date.split(' ')[1]);
    return dateB.getTime() - dateA.getTime();
  });
  

  return (
    <div className="relative border-l-2 border-blue-200 ml-4 py-4">
      {timelineItems.map((item, index) => (
        <div key={index} className="mb-8 pl-8 relative">
          <div className="absolute -left-4 top-1 h-8 w-8 bg-primary rounded-full flex items-center justify-center text-white">
            {item.icon}
          </div>
          <div className="bg-white p-5 rounded-lg shadow-md border border-gray-200">
            <p className="text-sm text-gray-500 font-medium">{item.date}</p>
            <h3 className="text-lg font-bold text-dark mt-1">{item.title}</h3>
            <p className="text-text-secondary">{item.subtitle}</p>
          </div>
        </div>
      ))}
    </div>
  );
};
