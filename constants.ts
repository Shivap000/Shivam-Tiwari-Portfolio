import type { CVData, Experience, Project, Certificate, Education } from './types';

export const cvData: CVData = {
  name: "Shivam Tiwari",
  title: "HR Professional | Talent Acquisition | HR Automation",
  location: "Malad West, Mumbai – 400095",
  phone: "+91 9321578720",
  email: "tiwarishivam90041@gmail.com",
  linkedin: "https://www.linkedin.com/in/shivam-tiwari-hr/", 
  summary: "HR professional with 4 years of experience in Talent Acquisition, HR automation and employee engagement. Skilled in managing the full recruitment lifecycle, developing AI-powered HR solutions, and enhancing organizational culture through innovative initiatives. Currently pursuing Human Resource Management & Analytics from IIM Kozhikode to strengthen expertise in data-driven HR strategies and advanced workforce analytics. Proven expertise in reducing TAT, stakeholder management and driving employee engagement through podcasts, cultural events and digital content creation.",
};

export const coreCompetencies: string[] = [
  "Talent Acquisition & Recruitment",
  "AI HR Automation & Chatbot Development",
  "HR Analytics & Dashboarding",
  "Stakeholder Management",
  "Employee Engagement & Event Management",
  "Internship Program Management",
  "Compensation & Benefits",
  "TAT (Turnaround Time) Optimization",
  "ERP & ATS Proficiency",
  "Video Editing & Content Creation",
];

export const technicalSkills: string[] = [
    "ERP Systems",
    "ATS Tools (Naukri, LinkedIn, Shine)",
    "Recruitment Analytics",
    "AI Tools",
    "Candidate Relationship Management",
    "Salary Negotiations",
    "Video Editing",
];


export const experiences: Experience[] = [
  {
    role: "Assistant Consultant - HR",
    company: "Credence Analytics Pvt. Ltd.",
    location: "Mumbai, Malad West",
    period: "Nov 2023 – Present",
    startDate: "Nov 2023",
    endDate: "Present",
    points: [
      "Independently managed 90% of talent acquisition, recruiting interns and lateral hires across Department teams (Product Development, Implementation, Product Management & MercuryFX).",
      "Closed 80+ intern positions and 50+ lateral positions across multiple business units.",
      "Achieved 100% success rate in closing positions quarterly, hiring junior to senior-level candidates.",
      "Designed and implemented an AI-powered HR Chatbot for new joiners to automate FAQs and improve onboarding experience.",
      "Launched and hosted an Employee Podcast Series, promoting knowledge-sharing and cross-department collaboration.",
      "Organized engagement events such as Ganpatti Murti Making, strengthening cultural values and employee bonding."
    ],
  },
  {
    role: "Jr. Human Capital Executive",
    company: "Hikvision Company",
    location: "Mumbai, Goregaon East",
    period: "Aug 2023 – Nov 2023",
    startDate: "Aug 2023",
    endDate: "Nov 2023",
    points: [
      "Recruited for IT and non-IT roles including Java Developers, Electrical Technicians, PL/SQL Developers, and Sales professionals.",
      "Sourced candidates via job portals and mass mailing while maintaining detailed trackers for recruitment progress.",
      "Conducted salary negotiations and ensured candidates joined as per scheduled timelines.",
    ],
  },
  {
    role: "Jr. Talent Acquisition Executive",
    company: "Harjai Computers Pvt. Ltd.",
    location: "Mumbai, Malad West",
    period: "June 2022 – April 2023",
    startDate: "Jun 2022",
    endDate: "Apr 2023",
    points: [
      "Specialized in IT staffing and recruitment, sourcing talent via Naukri, Shine, and LinkedIn for contract and permanent roles.",
      "Closed multiple niche IT profiles through targeted sourcing strategies.",
      "Successfully closed most of the positions using LinkedIn sourcing, demonstrating strong networking and headhunting skills.",
      "Earned 5 certificates of recognition from management for consistently achieving recruitment targets.",
    ],
  },
  {
    role: "HR Executive",
    company: "Talent Vision - HR",
    location: "Mumbai, Kandivali East",
    period: "Mar 2021 - June 2022",
    startDate: "Mar 2021",
    endDate: "Jun 2022",
    points: [
        "Recruited IT and non-IT candidates, focusing on BFSI clients like Kotak Securities, HDFC Bank, and ICICI Bank.",
        "Developed customized recruitment strategies and built a robust CV database for future hiring needs.",
        "Handled end-to-end recruitment cycle, sourcing, and managing candidates effectively."
    ]
  }
];

export const projects: Project[] = [
    {
        title: "AI HR Chatbot",
        description: "Designed and deployed a chatbot to support new joiners with FAQs and onboarding queries, improving the initial experience and reducing manual HR workload."
    },
    {
        title: "Employee Podcast Host",
        description: "Conducted podcast sessions featuring employees to share success stories and insights, fostering a culture of knowledge sharing and collaboration."
    },
    {
        title: "Cultural Events Organization",
        description: "Organized Ganpatti Murti Making and other engagement activities, fostering inclusivity and strengthening company culture."
    },
    {
        title: "Video Editing & Content Creation",
        description: "Produced and edited HR event highlights and internal communication materials to boost employee engagement and information dissemination."
    }
];

export const certificates: Certificate[] = [
    {
        name: "Human Resource Management & Analytics",
        issuer: "IIM Kozhikode",
        date: "Pursuing"
    },
    {
        name: "Freedom with AI",
        issuer: "Certificate",
        date: "Expected Aug 2025"
    },
    {
        name: "NextGen HR Recruitment & Talent Acquisition",
        issuer: "Udemy",
        date: "Completed"
    },
    {
        name: "HR Talent Management and Workforce Development",
        issuer: "Alison",
        date: "Completed"
    }
];

export const education: Education = {
    degree: "Bachelor of Commerce in Accounting & Finance",
    institution: "Prahladrai Dalmia Lion College of Commerce",
    university: "Mumbai University",
    cgpi: "7.73 CGPI",
    endDate: "May 2022"
};

export const activities: string[] = [
    "Gym", "Reading", "Yoga", "Meditation", "Travel"
];