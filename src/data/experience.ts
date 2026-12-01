export interface ExperienceEntry {
  id: string;
  type: 'Internship' | 'Certification & Track' | 'Education';
  organization: string;
  role: string;
  projectTitle?: string;
  periodLabel: string;
  location?: string;
  summary: string;
  technologies: string[];
  capabilities: string[];
}

export const EXPERIENCE: ExperienceEntry[] = [
  {
    id: 'lt-edutech-internship',
    type: 'Internship',
    organization: 'L&T EduTech',
    role: 'Summer Internship',
    projectTitle: 'Intelligent Expense Categorization Using Transaction Data',
    periodLabel: 'Summer Internship',
    summary:
      'Engineered an end-to-end intelligent expense management system capable of analyzing transaction records, automating categorization, surfacing anomalies, and generating predictive spending insights.',
    technologies: ['React', 'Vite', 'FastAPI', 'Python', 'Machine Learning'],
    capabilities: [
      'Automated transaction categorization',
      'Financial analytics',
      'Budget tracking',
      'Anomaly detection',
      'Forecasting',
      'Intelligent financial recommendations',
    ],
  },
  {
    id: 'lt-ui-ux-course',
    type: 'Certification & Track',
    organization: 'L&T EduTech',
    role: 'L&T UI/UX Developer Course',
    periodLabel: 'Design & Frontend Engineering',
    summary:
      'Completed specialized training in user interface architecture, visual hierarchy, interactive prototyping, and human-centered frontend craft.',
    technologies: ['UI/UX Design', 'Interaction Design', 'Design Systems', 'Frontend Architecture'],
    capabilities: [
      'Human-centered interface design',
      'Component system architecture',
      'Visual hierarchy & spatial layout',
      'Interactive usability refinement',
    ],
  },
  {
    id: 'christ-university-btech',
    type: 'Education',
    organization: 'CHRIST University',
    role: 'BTech Computer Science Engineering',
    periodLabel: 'Undergraduate Studies',
    location: 'Bengaluru, India',
    summary:
      'Pursuing Computer Science Engineering with a deep focus on artificial intelligence, machine learning, algorithms, distributed systems, and practical software craftsmanship.',
    technologies: ['C', 'C++', 'Java', 'Python', 'Algorithms', 'Machine Learning'],
    capabilities: [
      'Foundational data structures & graph algorithms',
      'Machine learning & exploratory data analytics',
      'Full-stack web systems engineering',
      'Applied research in privacy-preserving & spatial AI',
    ],
  },
];
