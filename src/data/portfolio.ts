export interface NavItem {
  id: string;
  label: string;
}

export interface EducationEntry {
  id: string;
  level: string;
  course: string;
  college: string;
  summary: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  items: string[];
}

export interface ProjectEntry {
  id: string;
  number: string;
  title: string;
  category: string;
  technologies: string[];
  description: string;
  highlights: string[];
  liveUrl?: string;
  githubUrl?: string;
  imageSrc: string;
  imageAlt: string;
}

export const NAV_ITEMS: NavItem[] = [
  {id: 'home', label: 'Home'},
  {id: 'about', label: 'About'},
  {id: 'education', label: 'Education'},
  {id: 'skills', label: 'Skills'},
  {id: 'projects', label: 'Projects'},
  {id: 'resume', label: 'Resume'},
  {id: 'contact', label: 'Contact'},
];

export const HERO_ROLES: string[] = [
  'AI & ML Enthusiast',
  'Python Developer',
  'Computer Science Engineering Student',
];

export const PORTFOLIO_DATA = {
  personal: {
    wordmark: 'PARTH',
    name: 'Parth Nandyalkar',
    title: 'Computer Science Engineering Student | AI & ML',
    intro:
      'Exploring Artificial Intelligence, Machine Learning and Cybersecurity while building practical technology solutions.',
    location: 'Belagavi, India',
    email: 'parthnandyalkar2006@gmail.com',
    // Configure valid public profile URLs here when available:
    linkedinUrl:
      'https://www.linkedin.com/in/parth-nandyalkar-70bb05452?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    githubUrl: 'https://github.com/parth07-del',
  },
  about: {
    paragraphs: [
      'Starting with a Diploma in Computer Science and advancing into Computer Science Engineering (AI & ML), I focus on turning core computing fundamentals into practical software.',
      'My curiosity spans Artificial Intelligence, Machine Learning, cybersecurity, and clean programming—driven by building hands-on projects and learning something better every day.',
    ],
    interests: ['Cricket', 'Painting', 'Technology', 'Learning'],
  },
  education: [
    {
      id: 'engineering',
      level: 'Engineering',
      course: 'Computer Science Engineering (AI & ML)',
      college: 'Jain College of Engineering and Research, Belagavi.',
      summary:
        'Specializing in Artificial Intelligence, Machine Learning, data structures, and applied software engineering.',
    },
    {
      id: 'diploma',
      level: 'Diploma',
      course: 'Computer Science',
      college: 'KLS Shri Vasantrao Potdar Polytechnic, Belagavi.',
      summary:
        'Built a strong technical foundation in programming logic, relational databases, and core computing concepts.',
    },
  ] as EducationEntry[],
  skills: [
    {
      id: 'programming',
      title: 'Programming',
      items: ['Python', 'C', 'Java'],
    },
    {
      id: 'database',
      title: 'Database',
      items: ['SQL', 'DBMS'],
    },
    {
      id: 'tools',
      title: 'Tools',
      items: ['Git', 'VS Code', 'Excel', 'PowerPoint'],
    },
    {
      id: 'interests',
      title: 'Areas of Interest',
      items: [
        'Artificial Intelligence',
        'Machine Learning',
        'Cybersecurity',
        'Data Structures',
      ],
    },
  ] as SkillCategory[],
  projects: [
    {
      id: 'packet-sniffer',
      number: '01',
      title: 'Packet Sniffer',
      category: 'Networking & Cybersecurity',
      technologies: ['Python', 'Tkinter', 'Scapy'],
      description:
        'A network monitoring tool designed to capture and analyze network packets.',
      highlights: [
        'Real-time packet capture and header inspection using Scapy',
        'Structured protocol visibility across TCP, UDP, and IP traffic',
        'Clean Tkinter desktop interface for observing live traffic flow',
      ],
      imageSrc: '/src/assets/images/project_packet_sniffer_1796454237269.jpg',
      imageAlt:
        'Dark futuristic network topology visualization representing Packet Sniffer',
    },
    {
      id: 'phishing-detector',
      number: '02',
      title: 'Phishing Message Detector',
      category: 'AI & Digital Security',
      technologies: ['Python', 'Flask', 'AI API'],
      description:
        'An educational security application built to analyze suspicious messages and highlight potential phishing indicators.',
      highlights: [
        'Detects social-engineering urgency cues and deceptive patterns',
        'Lightweight Python and Flask request-response web architecture',
        'AI-assisted reasoning to explain why a message may be risky',
      ],
      imageSrc: '/src/assets/images/project_phishing_detector_1796454238236.jpg',
      imageAlt:
        'Dark glass security prism and scanning plane representing Phishing Message Detector',
    },
    {
      id: 'greenq',
      number: '03',
      title: 'GreenQ – Hybrid Quantum Renewable Energy Scheduler',
      category: 'AI & Optimization',
      technologies: [
        'Optimization Algorithms',
        'Quantum-Inspired Modeling',
        'Web Interface',
      ],
      description:
        'An experimental prototype exploring renewable energy utilization through flexible demand scheduling and quantum-inspired optimization.',
      highlights: [
        'Aligns flexible energy loads with variable renewable supply',
        'Compares classical scheduling against quantum-inspired methods',
        'Interactive web prototype deployed for live experimentation',
      ],
      liveUrl: 'https://green-q-nine.vercel.app/',
      imageSrc: '/src/assets/images/project_greenq_scheduler_1796454238427.jpg',
      imageAlt:
        'Luminous electric blue and violet optimization wave visualization representing GreenQ',
    },
  ] as ProjectEntry[],
};
