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
  geometry: 'monolith' | 'arch' | 'grid' | 'prism';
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
  brand: 'AUREUM',
  name: 'Maheswari M',
  title: 'Full-Stack & Applied AI Developer',
  location: 'Thanjavur, Tamil Nadu, India',
  availability: 'Available for Full-Stack, Applied AI & Cloud Roles',
  heroHeadline: 'DESIGNING IDEAS INTO REALITY.',
  heroSubtitle:
    'An independent creative mind exploring technology, design, and meaningful digital experiences.',
  email: 'maheswarimuruganantham57@gmail.com',
  phone: '+91 90253 38899',
  linkedin: 'https://www.linkedin.com/in/maheswari-m-621249358',
  github: 'https://github.com/maheswari9080',
  resumeUrl: './MW.pdf',
  portraitUrl: './m photo high quality.jpeg',
  summary:
    'Aspiring IT professional with practical experience in full-stack and backend development through internships and projects. Skilled in modern web technologies and eager to apply technical knowledge to real-world challenges.',
  philosophy:
    'Combining strong analytical thinking, adaptability, and a passion for learning new tools with structured software engineering and human-centered interfaces.',
  interests: [
    'Applied Artificial Intelligence & RAG Systems',
    'Responsive Full-Stack Web Architecture',
    'Data Analytics & Machine Learning',
    'UI/UX Craft & Accessible Design',
  ],
  languages: ['Tamil (Native)', 'English'],
  softSkills: [
    'Collaborative Teamwork',
    'Continuous Learning Agility',
    'Analytical Problem-Solving',
    'Professional Communication & Distillation',
  ],
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'greenglow',
    index: '01',
    title: 'Green Glow',
    category: 'Eco E-Commerce Platform',
    year: '2025',
    image: './assets/images/project-1.jpg',
    shortDesc:
      'Sustainable living storefront created as a user-focused environmental awareness and eco-commerce solution.',
    fullDesc:
      'Built a platform promoting sustainable living with a user-focused environmental awareness experience, encouraging greener lifestyle choices through structured product discovery and clean checkout flows.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'PHP'],
    highlights: [
      'Built a platform promoting sustainable living and eco-conscious choices',
      'Created a user-focused environmental awareness solution',
      'Engineered structured product catalog browsing and backend PHP integration',
    ],
  },
  {
    id: 'shoplane',
    index: '02',
    title: 'Shoplane',
    category: 'Retail E-Commerce Store',
    year: '2025',
    image: './assets/images/sho.png',
    shortDesc:
      'Multi-category retail e-commerce platform built for smooth browsing, cart management, and checkout.',
    fullDesc:
      'Designed and implemented a responsive retail storefront featuring modular product listing, interactive cart updates, and streamlined checkout flows for high user engagement.',
    technologies: ['HTML5', 'CSS3', 'Bootstrap', 'JavaScript'],
    highlights: [
      'Built an e-commerce platform for smooth browsing and purchasing',
      'Designed a user-friendly interface to improve engagement',
      'Implemented product listing, cart state, and checkout features',
    ],
  },
  {
    id: 'travelyaari',
    index: '03',
    title: 'TravelYaari',
    category: 'Travel Discovery Platform',
    year: '2025',
    image: './assets/images/project-3.jpg',
    shortDesc:
      'Responsive travel website showcasing tourist destinations with intuitive navigation and mobile optimization.',
    fullDesc:
      'Designed and developed a responsive travel platform highlighting tourist destinations with interactive JavaScript UI elements and a mobile-first architectural layout.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'PHP'],
    highlights: [
      'Designed and developed a responsive travel website showcasing tourist destinations',
      'Implemented interactive UI elements using JavaScript to enhance user experience',
      'Built a visually balanced frontend with optimized layout and mobile responsiveness',
    ],
  },
  {
    id: 'callcenter',
    index: '04',
    title: 'Call Center Assistance',
    category: 'Web-Based Support Platform',
    year: '2026',
    image: './assets/images/project-4.png',
    shortDesc:
      'Structured, responsive web-based customer assistance platform built with React for smooth operator navigation.',
    fullDesc:
      'Developed a web-based support platform featuring a structured layout, responsive design, and streamlined interaction workflows to improve usability and resolution performance.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'React'],
    highlights: [
      'Developed a web-based platform with structured layout and responsive design',
      'Designed user-friendly interface for smooth navigation and interaction',
      'Implemented core React functionalities to enhance usability and performance',
    ],
  },
];

export const EXPERTISE: ExpertiseCluster[] = [
  {
    id: 'frontend',
    index: '01',
    title: 'Frontend Architecture',
    subtitle: 'Responsive Interfaces & Component Systems',
    geometry: 'monolith',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Bootstrap', 'UI/UX Design'],
  },
  {
    id: 'backend',
    index: '02',
    title: 'Backend & Databases',
    subtitle: 'APIs, Server Logic & Data Modeling',
    geometry: 'arch',
    skills: ['PHP', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'REST APIs', 'Java'],
  },
  {
    id: 'ai',
    index: '03',
    title: 'Applied AI & Data Science',
    subtitle: 'Generative AI, RAG & Machine Learning',
    geometry: 'prism',
    skills: [
      'Python',
      'Machine Learning',
      'Generative AI',
      'RAG Solutions & Fine-Tuning',
      'NLP',
      'Object Detection (Computer Vision)',
      'Data Analytics',
      'Azure AI Foundry',
    ],
  },
  {
    id: 'tooling',
    index: '04',
    title: 'Engineering Tools & Security',
    subtitle: 'Workflows, Versioning & Cyber Foundations',
    geometry: 'grid',
    skills: [
      'Git',
      'GitHub',
      'Postman',
      'VS Code',
      'AI IDEs & Integration',
      'Cyber Security',
      'Cryptography',
    ],
  },
];

export const TIMELINE: TimelineEntry[] = [
  {
    id: 'mca',
    period: 'July 2025 – May 2027',
    kind: 'Education',
    title: 'Master of Computer Application (MCA)',
    organization: 'Alagappa University',
    description:
      'Postgraduate specialization in software engineering, cloud architecture, and applied artificial intelligence.',
    highlights: ['Postgraduate Computer Applications', 'Applied AI & Full-Stack Focus'],
  },
  {
    id: 'ai-nov',
    period: 'November 2025 – December 2025',
    kind: 'Internship',
    title: 'Employability Skills & Digital Literacy with AI',
    organization: 'AICTE · Edunet · Microsoft Virtual Cohort',
    description:
      'Acquired practical knowledge in AI, Data Analytics, and ML techniques through real-world mini-projects.',
    highlights: [
      'Performed data cleaning, visualization, and exploratory analysis',
      'Built and evaluated basic machine learning models',
      'Collaborated on mini-projects using real-world data',
    ],
  },
  {
    id: 'ai-jul',
    period: 'July 2025 – August 2025',
    kind: 'Internship',
    title: 'Virtual Internship on Artificial Intelligence & Data Science',
    organization: 'Virtual AI & Data Science Program',
    description:
      'Hands-on foundation in AI and Data Science workflows, preprocessing pipelines, and model evaluation.',
    highlights: [
      'Assisted in data collection, preprocessing, and analysis',
      'Built and tested simple machine learning models',
      'Collaborated with team members to improve model performance and accuracy',
    ],
  },
  {
    id: 'bsc',
    period: 'June 2022 – June 2025',
    kind: 'Education',
    title: 'B.Sc. Computer Science',
    organization: 'Gandhigram Rural Institute',
    description:
      'Undergraduate foundation in computer science, algorithms, database management, and web development.',
    highlights: ['Core Computer Science', 'Web & Database Foundations'],
  },
  {
    id: 'certs',
    period: '2025 – 2026',
    kind: 'Certification',
    title: '133 Verified Credentials & IBM Datathon 2026',
    organization: 'Microsoft, Infosys, IBM, GUVI & Edunet',
    description:
      'Verified portfolio of Infosys AI Foundation & Generative AI, RAG-Based Solutions, Computer Vision, Azure AI Foundry, Python Data Analytics, and IBM Datathon 2026 participation.',
    highlights: [
      '36 Internship Records',
      '95 Cloud, AI & Software Course Certificates',
      '2 Extra & Hackathon Records (IBM Datathon 2026)',
    ],
  },
];
