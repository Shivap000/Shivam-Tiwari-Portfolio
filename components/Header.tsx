import React from 'react';
import type { CVData, Tab } from '../types';
import { PhoneIcon, EnvelopeIcon, MapPinIcon, LinkedInIcon, DownloadIcon } from './icons';

interface HeaderProps {
  cvData: CVData;
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
  onDownload: () => void;
}

const NavButton: React.FC<{
  label: string;
  tabName: Tab;
  activeTab: Tab;
  onClick: (tab: Tab) => void;
}> = ({ label, tabName, activeTab, onClick }) => {
  const isActive = activeTab === tabName;
  return (
    <button
      onClick={() => onClick(tabName)}
      className={`px-4 py-2 rounded-md text-sm font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary ${
        isActive
          ? 'bg-primary text-white shadow-md'
          : 'text-text-secondary hover:bg-blue-100 hover:text-primary'
      }`}
    >
      {label}
    </button>
  );
};

export const Header: React.FC<HeaderProps> = ({ cvData, activeTab, setActiveTab, onDownload }) => {
  const handlePreviewDownload = () => {
    const pageHtml = document.documentElement.outerHTML;
    const blob = new Blob([pageHtml], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'CV_Preview.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <header className="bg-white p-6 sm:p-8 rounded-xl shadow-lg border border-gray-200">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
        <div>
          <h1 className="text-4xl font-bold text-primary">{cvData.name}</h1>
          <p className="text-lg text-text-secondary mt-1">{cvData.title}</p>
        </div>
        <div className="mt-4 md:mt-0 flex flex-col items-start md:items-end space-y-2 text-sm">
          <div className="flex items-center text-text-secondary">
            <EnvelopeIcon /><a href={`mailto:${cvData.email}`} className="ml-2 hover:text-accent">{cvData.email}</a>
          </div>
          <div className="flex items-center text-text-secondary">
            <PhoneIcon /><span className="ml-2">{cvData.phone}</span>
          </div>
          <div className="flex items-center text-text-secondary">
            <MapPinIcon /><span className="ml-2">{cvData.location}</span>
          </div>
           <div className="flex items-center text-text-secondary">
            <LinkedInIcon /><a href={cvData.linkedin} target="_blank" rel="noopener noreferrer" className="ml-2 hover:text-accent">LinkedIn Profile</a>
          </div>
        </div>
      </div>
      <div className="mt-6 pt-4 border-t border-gray-200 flex flex-wrap justify-between items-center gap-4">
        <nav className="flex flex-wrap gap-2">
          <NavButton label="Professional CV" tabName="cv" activeTab={activeTab} onClick={setActiveTab} />
          <NavButton label="My Journey" tabName="journey" activeTab={activeTab} onClick={setActiveTab} />
          <NavButton label="Projects" tabName="projects" activeTab={activeTab} onClick={setActiveTab} />
          <NavButton label="Certificates" tabName="certificates" activeTab={activeTab} onClick={setActiveTab} />
        </nav>
        <div className="flex items-center flex-wrap gap-2">
           <button
              onClick={handlePreviewDownload}
              aria-label="Download HTML preview"
              className="flex items-center gap-2 px-4 py-2 rounded-md text-sm font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 bg-green-600 text-white shadow-md hover:bg-green-700"
            >
              <DownloadIcon />
              <span>Download Preview</span>
            </button>
          <button
            id="download-button"
            onClick={onDownload}
            aria-label="Download CV as PDF"
            className="flex items-center gap-2 px-4 py-2 rounded-md text-sm font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary bg-secondary text-white shadow-md hover:bg-primary"
          >
            <DownloadIcon />
            <span>Download PDF</span>
          </button>
        </div>
      </div>
    </header>
  );
};