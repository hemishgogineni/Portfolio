export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  summary: string;
  extendedDescription: string;
  stack: string[];
  highlights: string[];
  datasetOrAlgorithm?: string;
  visualMotif: 'finance-lattice' | 'traffic-grid' | 'endurance-telemetry' | 'graph-routing' | 'federated-spatial';
  /**
   * Optional editable links. Leave empty until ready to publish repository or live demo.
   */
  repositoryUrl: string;
  demoUrl: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'intelligent-expense-categorization',
    index: '01',
    title: 'INTELLIGENT EXPENSE CATEGORIZATION',
    category: 'Applied Machine Learning & FinTech',
    summary:
      'An intelligent expense management application that categorizes financial transactions and provides spending insights.',
    extendedDescription:
      'Built during the L&T EduTech Summer Internship around real-world transaction data. Combines an interactive React and Vite interface with a FastAPI inference backend and machine learning pipelines for automated categorization, anomaly detection, and proactive financial guidance.',
    stack: ['React', 'Vite', 'FastAPI', 'Python', 'Machine Learning'],
    highlights: [
      'Automated transaction categorization',
      'Financial analytics',
      'Budget tracking',
      'Anomaly detection',
      'Forecasting',
      'Intelligent financial recommendations',
    ],
    visualMotif: 'finance-lattice',
    repositoryUrl: '',
    demoUrl: '',
  },
  {
    id: 'smarter-cities-smoother-traffic',
    index: '02',
    title: 'SMARTER CITIES, SMOOTHER TRAFFIC',
    category: 'AI Simulation & Urban Mobility',
    summary:
      'An AI-powered traffic simulation application that uses machine learning to optimize traffic signal timing and reduce congestion.',
    extendedDescription:
      'Simulates dynamic four-way urban intersections with adaptive signal timing driven by a Decision Tree model. Tracks multi-lane vehicles, estimates congestion and emissions, analyzes waiting times, and dynamically prioritizes emergency vehicles.',
    stack: ['Python', 'Tkinter', 'Machine Learning'],
    highlights: [
      'Four-way intersection simulation',
      'Adaptive signal management',
      'Decision Tree model',
      'Congestion estimation',
      'Vehicle tracking',
      'Waiting-time analysis',
      'Emission estimation',
      'Emergency vehicle prioritization',
    ],
    datasetOrAlgorithm: 'Decision Tree Adaptive Signal Controller',
    visualMotif: 'traffic-grid',
    repositoryUrl: 'https://github.com/hemishgogineni/smarter_cities_smoother_traffic',
    demoUrl: '',
  },
  {
    id: 'backyard-ultra-endurance-analytics',
    index: '03',
    title: 'BACKYARD ULTRA ENDURANCE ANALYTICS',
    category: 'Data Analytics & Predictive Modeling',
    summary:
      'An exploratory data analytics project focused on endurance performance and dropout prediction.',
    extendedDescription:
      'Bridges endurance sport fascination with quantitative data exploration. Analyzes lap-by-lap attrition curves, pacing shifts, and fatigue thresholds across multi-year Backyard Ultra race logs to understand endurance sustainability and dropout patterns.',
    stack: ['Python', 'Data Analytics', 'Pandas', 'NumPy', 'Scikit-learn'],
    highlights: [
      'Exploratory data analysis',
      'Endurance performance patterns',
      'Lap-based analysis',
      'Dropout prediction',
      'Data visualization',
    ],
    datasetOrAlgorithm: '15,180 lap records across 939 race starts (2022–2026)',
    visualMotif: 'endurance-telemetry',
    repositoryUrl: '',
    demoUrl: '',
  },
  {
    id: 'campus-navigation-system',
    index: '04',
    title: 'CAMPUS NAVIGATION SYSTEM',
    category: 'Algorithms & Graph Theory',
    summary:
      "A graph-based campus navigation system implementing Dijkstra's shortest-path algorithm.",
    extendedDescription:
      'Models campus landmarks, walkways, and weighted traversal distances as a structured graph in C, computing optimal shortest paths between arbitrary campus destinations with deterministic algorithmic efficiency.',
    stack: ['C', 'Data Structures and Algorithms'],
    highlights: [
      "Dijkstra's shortest-path algorithm",
      'Weighted campus topology graph',
      'Deterministic route computation',
      'Memory-efficient C implementation',
    ],
    datasetOrAlgorithm: "Dijkstra's Shortest-Path Graph Traversal",
    visualMotif: 'graph-routing',
    repositoryUrl: '',
    demoUrl: '',
  },
  {
    id: 'federated-learning-spatial-computing',
    index: '05',
    title: 'FEDERATED LEARNING FOR PRIVACY-PRESERVING SPATIAL COMPUTING',
    category: 'Distributed AI & Spatial Computing Research',
    summary:
      'Research exploring privacy-preserving machine learning for spatial computing and Apple Vision Pro/XR environments.',
    extendedDescription:
      'Investigates decentralized model training directly across spatial computing edge nodes so sensitive gaze, gesture, and environmental signals remain local while global intelligence aggregates via Federated Averaging (FedAvg).',
    stack: ['Federated Learning', 'Privacy-Preserving AI', 'Edge Computing', 'FedAvg', 'Spatial Computing'],
    highlights: [
      'Federated Learning',
      'Privacy preservation',
      'Edge computing',
      'Distributed machine learning',
      'FedAvg',
    ],
    datasetOrAlgorithm: 'Federated Averaging (FedAvg) across XR Edge Nodes',
    visualMotif: 'federated-spatial',
    repositoryUrl: '',
    demoUrl: '',
  },
];
