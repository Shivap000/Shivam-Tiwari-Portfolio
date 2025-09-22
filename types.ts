export interface CVData {
  name: string;
  title: string;
  location: string;
  phone: string;
  email: string;
  linkedin: string;
  summary: string;
}

export interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  startDate: string; // for timeline
  endDate: string; // for timeline
  points: string[];
}

export interface Project {
  title: string;
  description: string;
}

export interface Certificate {
  name: string;
  issuer: string;
  date: string;
}

export interface Education {
    degree: string;
    institution: string;
    university: string;
    cgpi: string;
    endDate: string;
}

export type Tab = 'cv' | 'journey' | 'projects' | 'certificates';