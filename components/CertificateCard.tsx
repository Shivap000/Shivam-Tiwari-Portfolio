
import React from 'react';
import type { Certificate } from '../types';

export const CertificateCard: React.FC<Certificate> = ({ name, issuer, date }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 transition-transform duration-300 hover:scale-105 hover:shadow-lg">
      <h3 className="text-xl font-bold text-primary">{name}</h3>
      <p className="text-text-secondary font-medium mt-1">{issuer}</p>
      <p className="text-sm text-gray-500 mt-2">{date}</p>
    </div>
  );
};
