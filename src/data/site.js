export const profile = {
  name: 'Raj Maurya',
  handle: 'rajm012',
  role: 'Software development · Deep learning · Quantitative finance',
  headline: 'I build software and model fluids and markets.',
  intro:
    'I`m a final-year Mathematics & Computing student at IIT Mandi. I build web and Linux apps, use neural networks to study fluid dynamics, and work on quantitative finance, from hedging derivatives to modelling Indian equities.',
  location: 'Mandi, Himachal Pradesh, India',
  email: 'rajmahimaurya@gmail.com',
  resume: '/Raj-Maurya-Resume.pdf',
  links: {
    github: 'https://github.com/rajm012',
    linkedin: 'https://www.linkedin.com/in/raj-maurya-271b32237/',
    orcid: 'https://orcid.org/0009-0005-8225-5852',
    arxiv: 'https://arxiv.org/abs/2610.10449',
  },
};

export const now = [
  {
    label: 'Ongoing research',
    text: 'Can one model predict flow across different artery geometries? Can a phone camera read soil infos?',
    to: '/research#ongoing',
  },
  {
    label: 'Quantitative finance',
    text: 'I`m testing neural-network superhedges and building Trade, a chart-pattern detector for Indian equities.',
    to: '/projects#ongoing',
  },
  {
    label: 'Software & competitions',
    text: 'I`m building EXOCORTEX and working on two Kaggle challenges, Santa and Name-That-LLM.',
    to: '/projects#ongoing',
  },
];

export const experience = [
  {
    role: 'Software Development Intern',
    org: 'Pinch',
    period: 'May — Jul 2026',
    points: [
      'Shipped and tested production features for a React Native app with an Express + GraphQL backend in an agile team.',
      'Translated product requirements into scoped, reviewable delivery increments.',
      'Validated releases with design and QA, documenting edge cases before handoff.',
    ],
  },
  {
    role: 'Deep Learning Research — Physics-informed models',
    org: 'IIT Mandi, with Dr. Doyel Pandey',
    period: '2026 — now',
    points: [
      'First author of SAGE-PINN (arXiv 2610.10449), a singularity-free PINN for axisymmetric multiphysics flow, under review at Journal of Computational Physics since 8 October 2026.',
      'Co-author of SAFE-PINN for electroosmotic flow in nanochannels, under review at Physics of Fluids since 30 October 2026.',
    ],
  },
  {
    role: 'Teaching Assistant — Software Development with AI',
    org: 'Himshikhar, IIT Mandi',
    period: 'May — Jul 2026',
    points: [
      'Mentored undergraduate cohorts and ran labs on building software with AI tools.',
      'Supported course delivery and assessment under fixed deadlines while managing concurrent student groups.',
    ],
  },
  {
    role: 'Research Intern — Computational complexity',
    org: 'IIT Mandi',
    period: 'Dec 2024 — Jan 2025',
    points: ['Studied NP-completeness, complexity classes and formal reductions, and approximation strategies.'],
  },
];

export const achievements = [
  { title: 'AMEX CodeStreet 2026 — Finalist', detail: 'Top 6 teams nationally with JourneySync, a real-time journey-stitching platform.' },
  { title: 'Two deep learning papers under review', detail: 'SAGE-PINN at Journal of Computational Physics and SAFE-PINN at Physics of Fluids.' },
  { title: 'C-TAEA replication', detail: 'Full re-implementation of an IEEE TEVC constrained multi-objective algorithm.' },
  { title: 'Portable oxygen concentrator', detail: 'IoT-enabled prototype for low-resource settings.' },
];

export const education = [
  {
    school: 'Indian Institute of Technology Mandi',
    degree: 'B.Tech, Mathematics and Computing',
    period: '2023 — 2027',
    detail: 'CGPA 8.73 / 10',
    courses: [
      'Data Structures & Algorithms',
      'Machine Learning',
      'Deep Learning',
      'Linear Algebra',
      'ODEs & PDEs',
      'Probability & Statistics',
      'Optimization',
      'Mathematical Modelling',
      'Computer Networks',
      'Quantitative Finance',
      'Computational Finance',
      'Financial Engineering',
      'Fluid Mechanics',
      'Data Mining',
    ],
  },
  {
    school: 'BPMG Public School',
    degree: 'CBSE Class XII — Mathematics',
    period: '2022',
    detail: '93.6%',
  },
  {
    school: 'BPMG Public School',
    degree: 'CBSE Class X',
    period: '2020',
    detail: '94.4%',
  },
];

export const positions = [{ role: 'Core Member', org: 'Research Society, IIT Mandi', period: '2024 — now' }];

export const skills = [
  { group: 'Languages', items: ['Python', 'JavaScript', 'TypeScript', 'C++', 'Bash', 'SQL'] },
  { group: 'ML & DL', items: ['PyTorch', 'TensorFlow', 'Keras', 'scikit-learn', 'OpenCV'] },
  { group: 'Mathematical modelling', items: ['PINNs', 'ODEs / PDEs', 'SDEs', 'Fokker–Planck', 'Optimization', 'Stochastic modelling'] },
  { group: 'Scientific & quant', items: ['NumPy / SciPy', 'COMSOL Multiphysics', 'MATLAB', 'Qiskit', 'pymoo', 'yfinance'] },
  { group: 'Web & backend', items: ['React', 'Next.js', 'React Native', 'Node.js', 'Express', 'GraphQL', 'FastAPI', 'Flask'] },
  { group: 'Data & infra', items: ['PostgreSQL', 'Supabase', 'MongoDB', 'Docker', 'Git', 'Linux', 'Vercel'] },
];

export const certificates = [
  { title: 'Machine Learning', issuer: 'Coursera — Andrew Ng', file: '/certificates/Coursera-ML.pdf' },
  { title: 'Quantum Computing', issuer: 'Coursera', file: '/certificates/Coursera-QC.pdf' },
  { title: 'Dynamic Programming', issuer: 'Coursera', file: '/certificates/Coursera-DP.pdf' },
  { title: 'Intro to Machine Learning', issuer: 'Kaggle', file: '/certificates/Kaggle-ML.webp' },
  { title: 'Prompt Engineering', issuer: 'Cognitive AI', file: '/certificates/CognitiveAICertificate.pdf' },
  { title: 'Blockchain Basics', issuer: 'Rise In', file: '/certificates/Risein-Blockchain.pdf' },
  { title: 'Winter Research Internship', issuer: 'IIT Mandi', file: '/certificates/Internship-GauravSood.webp' },
];

export const interests = ['Films & series', 'Literature', 'Philosophy', 'Psychology', 'Running', 'Cycling', 'Travel', 'Music'];
