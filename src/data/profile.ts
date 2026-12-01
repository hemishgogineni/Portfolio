export interface SocialLink {
  id: 'github' | 'linkedin' | 'instagram';
  label: string;
  /**
   * Replace empty string with your live profile URL, e.g. 'https://github.com/username'.
   * When left empty, the UI renders a non-broken editable placeholder notice.
   */
  url: string;
  placeholderHandle: string;
}

export interface ProfileData {
  name: string;
  firstName: string;
  lastName: string;
  tagline: string;
  subtitle: string;
  heroDescription: string;
  education: {
    degree: string;
    institution: string;
    location: string;
  };
  aboutParagraphs: string[];
  interests: {
    title: string;
    detail: string;
  }[];
  contact: {
    headline: string;
    description: string;
    email: string;
  };
  socials: SocialLink[];
}

export const PROFILE: ProfileData = {
  name: 'Hemish Gogineni',
  firstName: 'HEMISH',
  lastName: 'GOGINENI',
  tagline: 'Building intelligence. Designing experiences. Exploring possibilities.',
  subtitle: 'Computer Science Student | AI & Software Developer',
  heroDescription:
    'I explore the intersection of artificial intelligence, software engineering and emerging technologies. I enjoy turning complex ideas into practical solutions and building digital experiences that make an impact.',
  education: {
    degree: 'BTech Computer Science Engineering',
    institution: 'CHRIST University',
    location: 'Bengaluru, India',
  },
  aboutParagraphs: [
    "I'm a Computer Science Engineering student interested in artificial intelligence, machine learning, software engineering and emerging technologies.",
    'I enjoy exploring new technologies, developing practical applications and continuously improving my technical abilities.',
    'Beyond technology, I enjoy running, fitness, photography and documenting personal growth.',
  ],
  interests: [
    {
      title: 'Running & Endurance Sports',
      detail: 'Long-distance conditioning, pacing discipline, and endurance data curiosity.',
    },
    {
      title: 'Fitness',
      detail: 'Consistent physical training built around steady, measurable habits.',
    },
    {
      title: 'Photography',
      detail: 'Observing quiet architectural geometry, light, contrast, and atmosphere.',
    },
    {
      title: 'Technology',
      detail: 'Exploring intelligent software, spatial interfaces, and distributed systems.',
    },
    {
      title: 'Personal Development',
      detail: 'Continuous sharpening of craft, focus, and engineering clarity.',
    },
    {
      title: 'Documenting Life',
      detail: 'Capturing milestones, runs, campus light, and evolving creative work.',
    },
  ],
  contact: {
    headline: "Let's create something meaningful.",
    description:
      'Always interested in connecting with people who enjoy technology, innovation and building meaningful experiences.',
    email: 'hemish.gogineni@btech.christuniversity.in',
  },
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      url: 'https://github.com/hemishgogineni',
      placeholderHandle: 'github.com/hemishgogineni',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/hemish-gogineni-560697310/',
      placeholderHandle: 'linkedin.com/in/hemish-gogineni-560697310',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      url: 'https://www.instagram.com/hemish__clicks/',
      placeholderHandle: '@hemish__clicks',
    },
  ],
};
