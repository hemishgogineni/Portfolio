export interface SkillGroup {
  id: string;
  category: string;
  subtitle: string;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming',
    category: 'PROGRAMMING',
    subtitle: 'Systems, algorithmic foundations & typed application logic',
    items: ['C', 'Java', 'Python', 'C++', 'JavaScript', 'TypeScript'],
  },
  {
    id: 'web',
    category: 'WEB',
    subtitle: 'Modern reactive interfaces, architecture & semantic styling',
    items: ['HTML', 'CSS', 'JavaScript', 'React', 'Next.js'],
  },
  {
    id: 'ai-data',
    category: 'AI AND DATA',
    subtitle: 'Statistical modeling, inference pipelines & exploratory analytics',
    items: ['Machine Learning', 'Data Analytics', 'Pandas', 'NumPy', 'Scikit-learn'],
  },
  {
    id: 'tools',
    category: 'TOOLS',
    subtitle: 'Version control, iterative notebooks & development environments',
    items: ['Git', 'GitHub', 'VS Code', 'PyCharm', 'IntelliJ', 'Jupyter Notebook'],
  },
];
