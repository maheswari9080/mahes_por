export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  year: string;
  image: string;
  shortDesc: string;
  fullDesc: string;
  technologies: string[];
  highlights: string[];
}

export interface ExpertiseCluster {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  skills: string[];
}

export interface TimelineEntry {
  id: string;
  period: string;
  kind: 'Education' | 'Internship' | 'Certification';
  title: string;
  organization: string;
  description: string;
  highlights: string[];
}

export const PROFILE = {
  name: 'Maheswari M',
  title: 'Full-Stack & Applied AI Developer',
  location: 'Thanjavur, Tamil Nadu',
  availability: 'Open to Full-Stack & Applied AI roles',
  heroHeadline: 'Building practical web apps and applied AI tools.',
  heroSubtitle:
    'MCA student in Thanjavur working across React, Node.js, PHP, and Python ML—backed by hands-on internships and 133 verified credentials.',
  email: 'maheswarimuruganantham57@gmail.com',
  phone: '+91 90253 38899',
  linkedin: 'https://www.linkedin.com/in/maheswari-m-621249358',
  github: 'https://github.com/maheswari9080',
  resumeUrl: './MW.pdf',
  portraitUrl: './m photo high quality.jpeg',
  summary:
    "I'm an MCA student at Alagappa University with a B.Sc. in Computer Science from Gandhigram Rural Institute. Over the past two years, I've built full-stack web projects and completed virtual internships in Python, data analytics, and applied AI.",
  philosophy:
    'I like keeping things straightforward: write clean, readable code, test edge cases early, and build interfaces that people can navigate without guesswork.',
  interests: [
    'Applied AI, RAG & Fine-Tuning',
    'Full-Stack Web Development',
    'Data Analytics & Machine Learning',
    'Accessible, Responsive UI',
  ],
  languages: ['Tamil (Native)', 'English'],
  softSkills: [
    'Team collaboration',
    'Fast learner with new tools',
    'Analytical debugging',
    'Clear documentation',
  ],
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'callcenter',
    index: '01',
    title: 'Call Center Assistance',
    category: 'Web Application',
    year: '2026',
    image: './assets/images/project-4.png',
    shortDesc:
      'Support dashboard built with React to help operators handle customer tickets and lookup workflows without clutter.',
    fullDesc:
      'Built a responsive web-based customer support interface using React. Focused on clear navigation, predictable layout hierarchy, and fast access to common operator actions during support calls.',
    technologies: ['React', 'JavaScript', 'HTML5', 'CSS3'],
    highlights: [
      'Structured dashboard layout for quick ticket scanning',
      'Component-based React UI for smooth view switching',
      'Responsive grid that adapts cleanly across desktop and tablet screens',
    ],
  },
  {
    id: 'greenglow',
    index: '02',
    title: 'Green Glow',
    category: 'E-Commerce Web App',
    year: '2025',
    image: './assets/images/project-1.jpg',
    shortDesc:
      'Eco-friendly product storefront with category browsing, product pages, and PHP backend handling.',
    fullDesc:
      'Created a full-stack storefront for sustainable everyday products. Implemented product catalog views, client-side interactions in JavaScript, and server-side form and catalog processing in PHP.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'PHP'],
    highlights: [
      'Product catalog browsing with clean category filtering',
      'PHP backend integration for storefront requests',
      'Mobile-friendly layout built without heavy frontend frameworks',
    ],
  },
  {
    id: 'shoplane',
    index: '03',
    title: 'Shoplane',
    category: 'Retail Storefront',
    year: '2025',
    image: './assets/images/sho.png',
    shortDesc:
      'Multi-category retail storefront featuring interactive cart state, item counts, and a responsive checkout flow.',
    fullDesc:
      'Designed and built a retail e-commerce frontend using Bootstrap and vanilla JavaScript. Users can browse clothing and accessories, add or remove items in the cart, and review order totals before checkout.',
    technologies: ['HTML5', 'CSS3', 'Bootstrap', 'JavaScript'],
    highlights: [
      'Dynamic cart state and live item counter in JavaScript',
      'Responsive product grid built with Bootstrap',
      'Straightforward checkout summary flow',
    ],
  },
  {
    id: 'travelyaari',
    index: '04',
    title: 'TravelYaari',
    category: 'Travel Website',
    year: '2025',
    image: './assets/images/project-3.jpg',
    shortDesc:
      'Destination discovery website showcasing travel spots with responsive cards and PHP backend support.',
    fullDesc:
      'Built a travel discovery site focused on Indian tourist destinations. Used JavaScript for interactive destination previews and PHP for backend handling, with a mobile-first layout.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'PHP'],
    highlights: [
      'Destination showcase with interactive JavaScript UI controls',
      'Consistent mobile and desktop navigation',
      'PHP backend integration for inquiry handling',
    ],
  },
];

export const EXPERTISE: ExpertiseCluster[] = [
  {
    id: 'frontend',
    index: '01',
    title: 'Frontend',
    subtitle: 'Interfaces & responsive layouts',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Bootstrap', 'UI/UX Design'],
  },
  {
    id: 'backend',
    index: '02',
    title: 'Backend & Data',
    subtitle: 'Server logic, APIs & storage',
    skills: ['PHP', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'REST APIs', 'Java'],
  },
  {
    id: 'ai',
    index: '03',
    title: 'Applied AI & ML',
    subtitle: 'Models, RAG & analytics',
    skills: [
      'Python',
      'Machine Learning',
      'Generative AI',
      'RAG & Fine-Tuning',
      'NLP',
      'Object Detection (CV)',
      'Data Analytics',
      'Azure AI Foundry',
    ],
  },
  {
    id: 'tooling',
    index: '04',
    title: 'Tools & Security',
    subtitle: 'Workflows & fundamentals',
    skills: [
      'Git',
      'GitHub',
      'Postman',
      'VS Code',
      'AI IDEs',
      'Cyber Security',
      'Cryptography',
    ],
  },
];

export const TIMELINE: TimelineEntry[] = [
  {
    id: 'mca',
    period: 'Jul 2025 – May 2027',
    kind: 'Education',
    title: 'Master of Computer Application (MCA)',
    organization: 'Alagappa University',
    description:
      'Postgraduate coursework in software engineering, cloud systems, and applied artificial intelligence.',
    highlights: ['Postgraduate Computer Applications', 'Applied AI & Full-Stack'],
  },
  {
    id: 'ai-nov',
    period: 'Nov 2025 – Dec 2025',
    kind: 'Internship',
    title: 'Employability Skills & Digital Literacy with AI',
    organization: 'AICTE · Edunet · Microsoft Virtual Cohort',
    description:
      'Worked on data cleaning, exploratory analysis, and introductory ML models through guided cohort mini-projects.',
    highlights: [
      'Data cleaning & visualization',
      'ML model evaluation',
      'Cohort mini-projects',
    ],
  },
  {
    id: 'ai-jul',
    period: 'Jul 2025 – Aug 2025',
    kind: 'Internship',
    title: 'AI & Data Science Virtual Internship',
    organization: 'Virtual AI & Data Science Program',
    description:
      'Practiced dataset preprocessing, feature preparation, and basic model training and accuracy testing.',
    highlights: [
      'Data collection & preprocessing',
      'Model training & testing',
      'Team collaboration',
    ],
  },
  {
    id: 'bsc',
    period: 'Jun 2022 – Jun 2025',
    kind: 'Education',
    title: 'B.Sc. Computer Science',
    organization: 'Gandhigram Rural Institute',
    description:
      'Undergraduate degree covering core programming, algorithms, database management, and web development.',
    highlights: ['Core Computer Science', 'Web & Databases'],
  },
  {
    id: 'certs',
    period: '2025 – 2026',
    kind: 'Certification',
    title: '133 Verified Credentials & IBM Datathon 2026',
    organization: 'Microsoft, Infosys, IBM, GUVI & Edunet',
    description:
      'Completed coursework and assessments across Infosys Generative AI, RAG solutions, Computer Vision, Azure AI Foundry, Python Data Analytics, and IBM Datathon 2026.',
    highlights: [
      '36 Internship Records',
      '95 Course Certificates',
      '2 Datathon & Extra Records',
    ],
  },
];
