export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  domain: string;
  description: string;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'aws-certified-ai-practitioner',
    title: 'AWS Certified AI Practitioner',
    issuer: 'Amazon Web Services',
    domain: 'Artificial Intelligence & Cloud ML Foundations',
    description:
      'Validated understanding of foundational AI, machine learning concepts, generative AI workflows, and responsible AI practices.',
  },
  {
    id: 'lt-ui-ux-developer',
    title: 'L&T UI/UX Developer Course',
    issuer: 'L&T EduTech',
    domain: 'Interface Architecture & Experience Engineering',
    description:
      'Structured training in modern UI/UX design principles, component hierarchy, usability, and interactive frontend craftsmanship.',
  },
  {
    id: 'cisco-discovering-entrepreneurship',
    title: 'Cisco Discovering Entrepreneurship',
    issuer: 'Cisco Networking Academy',
    domain: 'Product Strategy & Venture Thinking',
    description:
      'Explored problem framing, technology-driven product ideation, and translating engineering concepts into practical user value.',
  },
];
