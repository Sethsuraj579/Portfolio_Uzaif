export type NavSectionKey = 'story' | 'jobs' | 'message';

export interface NavItem {
  key: NavSectionKey;
  label: string;
}

export interface SocialItem {
  label: string;
  href: string;
}

export const BACKGROUND_IMAGE_URL =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260729_022513_486985a2-ac8c-4278-91a8-071dcd9fcaff.png&w=1280&q=85';

export const PORTRAIT_IMAGE_URL =
  '/assets/aistudio/WhatsApp_Image_2026-12-07_at_4.41.55_PM_d32d92d2.jpeg';
export const RESUME_PDF_URL = '/assets/aistudio/Mohd_Uzaif_Ansari_Resume_e2aa4858.pdf';

export const NAV_ITEMS: NavItem[] = [
  { key: 'story', label: 'Story' },
  { key: 'jobs', label: 'Jobs' },
  { key: 'message', label: 'Message' },
];

export const SOCIAL_ITEMS: SocialItem[] = [
  { label: 'LinkedIn', href: 'https://linkedin.com/in/mohd-uzaif-ansari' },
  { label: 'GitHub', href: 'https://github.com/mohammad-uzaif' },
  { label: 'Portfolio', href: 'https://portfoliouzaif.netlify.app' },
];

export const RESUME_DATA = {
  brand: 'Uzaif',
  fullName: 'Mohd Uzaif Ansari',
  year: '2026',
  marqueeFirst: 'Uzaif',
  marqueeSecond: 'Ansari',
  footerLeft: [
    'AI & React Engineer',
    'IEEE UPCON ’26 Researcher',
    'B.Tech CSE · 2023–2027',
  ],
  footerRight: ['Jaunpur, India', 'Mohd Uzaif Ansari'],
  summary:
    'Computer Science and Engineering undergraduate (B.Tech, 2023–2027) with hands-on industry experience as an Artificial Intelligence Intern at EdiGlobe and published research at IEEE UPCON 2026 (IIT Kanpur). Proficient in Python, JavaScript (ES6), React.js, HTML5, and CSS3, with practical project experience in AI-driven data analysis and Hyperledger Fabric blockchain optimization.',
  skills: [
    {
      group: 'Programming Languages',
      items: 'Python · JavaScript (ES6)',
    },
    {
      group: 'Web Technologies',
      items: 'HTML5 · CSS3 · React.js',
    },
    {
      group: 'AI & Data Analysis',
      items: 'Artificial Intelligence · Exploratory Data Analysis (EDA) · Data Cleaning & Preprocessing',
    },
    {
      group: 'Blockchain & Core Concepts',
      items: 'Hyperledger Fabric · Blockchain Transaction Orchestration · Agile Collaboration',
    },
    {
      group: 'Developer Tools',
      items: 'Git · GitHub · Visual Studio Code',
    },
  ],
  education: [
    {
      degree: 'Bachelor of Technology (B.Tech) in Computer Science and Engineering',
      institution: 'Prasad Institute of Technology, Jaunpur, Uttar Pradesh (Affiliated with AKTU, Lucknow)',
      period: '2023 – 2027',
    },
    {
      degree: 'Senior Secondary (Class XII) & Secondary (Class X)',
      institution: 'Dr. Rizvi Learners Academy (Class XII: 2021–2022 · Class X: 2019–2020)',
      period: '2019 – 2022',
    },
  ],
  certifications: [
    {
      title: 'Web Development Course',
      issuer: 'iDigitalPreneur Private Limited',
      date: 'February 2026',
    },
    {
      title: 'Python App Development Masterclass',
      issuer: 'App Development Bootcamp, Udemy (Learnify IT)',
      date: 'September 2025',
    },
  ],
  experience: [
    {
      role: 'Artificial Intelligence Intern',
      org: 'EdiGlobe',
      period: 'June 2026 – August 2026',
      points: [
        'Engineered an AI-assisted personal expense tracker to automatically categorize and log user financial transactions.',
        'Executed data cleaning, preprocessing, and exploratory data analysis (EDA) on COVID-19 datasets using Python to extract structured trends.',
        'Collaborated within a remote Agile workflow, maintaining clear technical documentation and delivering sprint milestones on schedule.',
      ],
    },
    {
      role: 'Part-Time Tutor & Student Mentor',
      org: 'Independent',
      period: 'Ongoing',
      points: [
        'Mentored students in core programming and analytical problem-solving by breaking down complex technical concepts into structured lessons.',
      ],
    },
  ],
  projects: [
    {
      name: 'Adaptive Intelligence Transaction Orchestrator (AITO)',
      subtitle: 'Blockchain Transaction System · Final-Year Major Project · Ongoing',
      points: [
        'Designing an AI-driven transaction orchestration system for Hyperledger Fabric to alleviate processing bottlenecks under high-volume workloads.',
        'Implementing adaptive scheduling logic to improve throughput and overall transaction handling efficiency across distributed nodes.',
      ],
    },
    {
      name: 'AI-Assisted Personal Expense Tracker',
      subtitle: 'EdiGlobe Internship Project',
      points: [
        'Built an intelligent expense tracking application capable of classifying and recording daily transaction entries to streamline personal finance management.',
      ],
    },
  ],
  research: {
    venue: 'IEEE UPCON 2026 (IIT Kanpur)',
    status: 'Accepted Paper',
    title:
      'Adaptive Intelligence Transaction Orchestrator (AITO) in Blockchain Bottleneck Reduction for Hyperledger Fabric.',
  },
  contact: {
    email: 'mohammaduzaif0111@gmail.com',
    phone: '+91 8303520685',
    rawPhone: '8303520685',
    location: 'Jaunpur, Uttar Pradesh, India',
  },
};
