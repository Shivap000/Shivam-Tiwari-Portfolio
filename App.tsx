import React, { useState, useRef } from 'react';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { Header } from './Header';
import { Section } from './Section';
import { ExperienceCard } from './ExperienceCard';
import { ProjectCard } from './ProjectCard';
import { CertificateCard } from './CertificateCard';
import { SkillBadge } from './SkillBadge';
import { Timeline } from './Timeline';
import {
  cvData,
  experiences,
  projects,
  certificates,
  coreCompetencies,
  technicalSkills,
  education,
  activities,
} from './constants';
import { BriefcaseIcon, AcademicCapIcon, SparklesIcon, PuzzlePieceIcon, RectangleStackIcon, UserCircleIcon, ChartPieIcon } from './icons';
import type { Tab } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('cv');
  const downloadContainerRef = useRef<HTMLDivElement>(null);

  const handleDownload = async () => {
    const element = downloadContainerRef.current;
    if (!element) {
      console.error("Download container not found");
      return;
    }

    // Ensure fonts are loaded and scroll to top for consistent capture
    await document.fonts.ready;
    window.scrollTo(0, 0);

    const canvas = await html2canvas(element, {
      scale: 2, // Higher scale for better quality
      useCORS: true,
      // Use onclone to hide the download button from the PDF without affecting the UI
      onclone: (document) => {
        const button = document.getElementById('download-button');
        if (button) {
          button.style.visibility = 'hidden';
        }
      },
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
    
    const imgProps = pdf.getImageProperties(imgData);
    const imgHeight = (imgProps.height * pdfWidth) / imgProps.width;
    
    let heightLeft = imgHeight;
    let position = 0;

    // Add the first page
    pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeight);
    heightLeft -= pdfHeight;

    // Add more pages if content is longer than one page
    while (heightLeft > 0) {
      position -= pdfHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeight);
      heightLeft -= pdfHeight;
    }
    
    pdf.save(`${cvData.name} - Portfolio.pdf`);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'journey':
        return (
          <Section title="My Journey" icon={<UserCircleIcon />}>
            <Timeline experiences={experiences} education={education} />
          </Section>
        );
      case 'projects':
        return (
          <Section title="Projects & Initiatives" icon={<PuzzlePieceIcon />}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {projects.map((project, index) => (
                <ProjectCard key={index} {...project} />
              ))}
            </div>
          </Section>
        );
      case 'certificates':
        return (
          <Section title="Certifications" icon={<RectangleStackIcon />}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {certificates.map((cert, index) => (
                <CertificateCard key={index} {...cert} />
              ))}
            </div>
          </Section>
        );
      case 'cv':
      default:
        return (
          <>
            <Section title="Professional Summary">
              <p className="text-text-secondary leading-relaxed">{cvData.summary}</p>
            </Section>

            <Section title="Core Competencies" icon={<SparklesIcon />}>
              <div className="flex flex-wrap gap-3">
                {coreCompetencies.map((skill, index) => <SkillBadge key={index} skill={skill} />)}
              </div>
            </Section>

            <Section title="Professional Experience" icon={<BriefcaseIcon />}>
              <div className="space-y-8">
                {experiences.map((exp, index) => (
                  <ExperienceCard key={index} {...exp} />
                ))}
              </div>
            </Section>

            <Section title="Projects & Initiatives" icon={<PuzzlePieceIcon />}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {projects.map((project, index) => (
                  <ProjectCard key={index} {...project} />
                ))}
              </div>
            </Section>
            
            <Section title="Certifications" icon={<RectangleStackIcon />}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {certificates.map((cert, index) => (
                  <CertificateCard key={index} {...cert} />
                ))}
              </div>
            </Section>
            
            <Section title="Technical Skills" icon={<ChartPieIcon />}>
                <div className="flex flex-wrap gap-3">
                    {technicalSkills.map((skill, index) => <SkillBadge key={index} skill={skill} />)}
                </div>
            </Section>

            <Section title="Education" icon={<AcademicCapIcon />}>
              <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
                  <h3 className="text-xl font-bold text-primary">{education.degree}</h3>
                  <p className="text-text-secondary font-medium">{education.institution}</p>
                  <p className="text-gray-500 text-sm mt-1">{education.university} | {education.cgpi} | {education.endDate}</p>
              </div>
            </Section>

            <Section title="Activities & Interests">
                <div className="flex flex-wrap gap-3">
                    {activities.map((activity, index) => <SkillBadge key={index} skill={activity} />)}
                </div>
            </Section>
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-text-primary">
      <div ref={downloadContainerRef} className="container mx-auto p-4 sm:p-6 lg:p-8 max-w-7xl">
        <Header cvData={cvData} activeTab={activeTab} setActiveTab={setActiveTab} onDownload={handleDownload} />
        <main className="mt-8">
          {renderContent()}
        </main>
         <footer className="text-center mt-12 py-6 border-t border-gray-200">
            <p className="text-sm text-gray-500">&copy; {new Date().getFullYear()} {cvData.name}. All Rights Reserved.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;