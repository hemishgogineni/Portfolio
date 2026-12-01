export interface ResearchTopic {
  id: string;
  title: string;
  code: string;
  summary: string;
  pillars: string[];
}

export const RESEARCH_INTERESTS: ResearchTopic[] = [
  {
    id: 'artificial-intelligence',
    title: 'Artificial Intelligence',
    code: 'R-01',
    summary: 'Designing reasoning and inference systems that augment human decision-making.',
    pillars: ['Autonomous decision logic', 'Applied intelligence'],
  },
  {
    id: 'machine-learning',
    title: 'Machine Learning',
    code: 'R-02',
    summary: 'Training structured models across tabular, temporal, and behavioral datasets.',
    pillars: ['Feature engineering', 'Generalization'],
  },
  {
    id: 'federated-learning',
    title: 'Federated Learning',
    code: 'R-03',
    summary: 'Collaborative decentralized training across distributed clients using FedAvg.',
    pillars: ['FedAvg aggregation', 'Edge synchronization'],
  },
  {
    id: 'privacy-preserving-ai',
    title: 'Privacy-Preserving AI',
    code: 'R-04',
    summary: 'Keeping raw personal sensor and spatial signals strictly local on user hardware.',
    pillars: ['On-device learning', 'Minimal data exposure'],
  },
  {
    id: 'spatial-computing',
    title: 'Spatial Computing',
    code: 'R-05',
    summary: 'Intelligent ambient interfaces crafted for Apple Vision Pro and XR environments.',
    pillars: ['XR intelligence', 'Depth-native UI'],
  },
  {
    id: 'computer-vision',
    title: 'Computer Vision',
    code: 'R-06',
    summary: 'Visual scene understanding, spatial perception, and real-time environmental parsing.',
    pillars: ['Scene perception', 'Visual inference'],
  },
  {
    id: 'human-centered-ai',
    title: 'Human-Centered AI',
    code: 'R-07',
    summary: 'Interfaces where machine intelligence feels calm, legible, and seamlessly integrated.',
    pillars: ['Intent clarity', 'Invisible complexity'],
  },
  {
    id: 'distributed-systems',
    title: 'Distributed Systems',
    code: 'R-08',
    summary: 'Coordinating state, edge compute, and resilient communication across nodes.',
    pillars: ['Decentralized coordination', 'Edge resilience'],
  },
];
