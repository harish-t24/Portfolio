export interface NavItem {
  id: string;
  label: string;
  mobileIcon?: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface SocialLink {
  name: string;
  handle: string;
  url: string;
  iconClass: string;
  cardIconClass?: string;
  variant: 'github' | 'linkedin' | 'whatsapp' | 'instagram';
}

export interface HighlightItem {
  iconClass: string;
  value: string;
  label: string;
}

export interface CertificateItem {
  iconClass: string;
  title: string;
  description: string;
}

export interface LeadershipItem {
  iconClass: string;
  tag: string;
  title: string;
  description: string;
}

export interface JourneyItem {
  year: string;
  description: string;
}

export interface ServiceItem {
  iconClass: string;
  title: string;
  description: string;
}

export interface SkillBarItem {
  name: string;
  iconClass: string;
  percentage: number;
}

export interface SkillBadgeItem {
  name: string;
  iconClass: string;
}

export interface SkillCategory {
  title: string;
  headerIconClass: string;
  type: 'bars' | 'badges';
  bars?: SkillBarItem[];
  badges?: SkillBadgeItem[];
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  details: string;
}

export interface ProjectItem {
  iconClass: string;
  tag: string;
  title: string;
  techStack: string[];
  description: string;
  features: string[];
  liveUrl?: string;
  codeUrl: string;
  codeLabel: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  bullets: { boldPrefix?: string; text: string }[];
  techTags?: string[];
  certificateUrl?: string;
  certificateLabel?: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];

export const MOBILE_BOTTOM_NAV: NavItem[] = [
  { id: 'home', label: 'Home', mobileIcon: 'fa-solid fa-house' },
  { id: 'about', label: 'About', mobileIcon: 'fa-solid fa-user' },
  { id: 'skills', label: 'Skills', mobileIcon: 'fa-solid fa-code' },
  { id: 'projects', label: 'Projects', mobileIcon: 'fa-solid fa-laptop-code' },
  { id: 'contact', label: 'Contact', mobileIcon: 'fa-solid fa-envelope' },
];

export const TYPING_WORDS: string[] = [
  'Full Stack Developer',
  'Python Developer',
  'Software Developer',
  'Cloud Enthusiast',
  'Problem Solver',
];

export const HERO_STATS: StatItem[] = [
  { value: '8.84', label: 'CGPA' },
  { value: '5+', label: 'Projects' },
  { value: '2+', label: 'Internships' },
  { value: '7+', label: 'Certificates' },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: 'GitHub',
    handle: 'harish-t24',
    url: 'https://github.com/harish-t24',
    iconClass: 'fab fa-github',
    cardIconClass: 'fab fa-github',
    variant: 'github',
  },
  {
    name: 'LinkedIn',
    handle: 'harish-t24',
    url: 'https://www.linkedin.com/in/harish-t24',
    iconClass: 'fab fa-linkedin',
    cardIconClass: 'fab fa-linkedin-in',
    variant: 'linkedin',
  },
  {
    name: 'Instagram',
    handle: 'harish.t_24',
    url: 'https://www.instagram.com/harish.t_24',
    iconClass: 'fab fa-instagram',
    cardIconClass: 'fab fa-instagram',
    variant: 'instagram',
  },
  {
    name: 'WhatsApp',
    handle: '+91 77089 11399',
    url: 'https://wa.me/917708911399',
    iconClass: 'fab fa-whatsapp',
    cardIconClass: 'fab fa-whatsapp',
    variant: 'whatsapp',
  },
];

export const ABOUT_HIGHLIGHTS: HighlightItem[] = [
  { iconClass: 'fas fa-code', value: '4+', label: 'Programming Languages' },
  { iconClass: 'fas fa-layer-group', value: '5+', label: 'Projects Completed' },
  { iconClass: 'fas fa-medal', value: '7+', label: 'Certifications' },
  { iconClass: 'fas fa-award', value: '2+', label: 'Internships' },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    iconClass: 'fa-solid fa-brain',
    title: 'Artificial Intelligence: Concepts and Techniques',
    description: 'NPTEL (Elite + Silver) with Score 76% and 4 Credits • October 2026',
  },
  {
    iconClass: 'fas fa-cloud',
    title: 'Cloud Computing',
    description: 'NPTEL (Elite) with Score 66% and 4 Credits • April 2026',
  },
  {
    iconClass: 'fas fa-award',
    title: 'Python for Data Science',
    description: 'NPTEL (Elite + Silver) with Score 75% and 2 Credits • July 2025',
  },
  {
    iconClass: 'fa-solid fa-database',
    title: 'PHP & MySQL Training',
    description: 'Spoken Tutorial, IIT Bombay (66.67% / 4 Credits) • April 2025',
  },
  {
    iconClass: 'fa-brands fa-java',
    title: 'Java Training',
    description: 'Spoken Tutorial, IIT Bombay (92.5% / 4 Credits) • Nov 2024',
  },
  {
    iconClass: 'fa-brands fa-python',
    title: 'Python Certification',
    description: 'GUVI Certification • Nov 2024',
  },
  {
    iconClass: 'fa-solid fa-keyboard',
    title: 'Typewriting in English',
    description: 'Junior Grade (First Class with Distinction) • Feb 2022',
  },
];

export const LEADERSHIP_ITEMS: LeadershipItem[] = [
  {
    iconClass: 'fa-solid fa-trophy',
    tag: '1st Prize Winner',
    title: '1st Prize in SUDO KODE',
    description:
      'Coding competition organized by TUX GLUG, Department of CSE, RGCET, demonstrating problem-solving and programming skills.',
  },
  {
    iconClass: 'fa-solid fa-lightbulb',
    tag: 'Hackathon 2026',
    title: 'Internal Hackathon 2026',
    description:
      'Participated in Internal Hackathon 2026 and demonstrated a Smart Curriculum Web Application.',
  },
  {
    iconClass: 'fa-solid fa-map-location-dot',
    tag: 'Hackathon 2024',
    title: 'Internal Hackathon 2024',
    description:
      'Participated in Internal Hackathon 2024 and demonstrated an Explore Tamil Nadu travel recommendation platform.',
  },
  {
    iconClass: 'fa-solid fa-briefcase',
    tag: 'Placement Cell',
    title: 'Student Placement Coordinator',
    description:
      'Coordinated communication between 350+ students, recruiters, and the placement cell, supporting placement activities and recruitment processes.',
  },
  {
    iconClass: 'fa-solid fa-user-graduate',
    tag: 'Academic Leadership',
    title: 'Class Representative',
    description:
      'Acted as a bridge between the students and the college administration to address academic concerns and coordinate department events.',
  },
  {
    iconClass: 'fa-solid fa-certificate',
    tag: 'Professional Growth',
    title: 'Personality Growth Webinar',
    description:
      'Attended professional development, communication, and leadership growth workshops.',
  },
];

export const CAREER_JOURNEY: JourneyItem[] = [
  {
    year: '2022',
    description: 'Junior Grade Typewriting in English (First Class with Distinction).',
  },
  {
    year: '2023',
    description: 'Completed 12th Standard (81%) & commenced B.Tech CSE at RGCET.',
  },
  {
    year: '2024',
    description:
      '1st Prize in SUDO KODE, Internal Hackathon (Explore Tamil Nadu), Spoken Tutorial Java (92.5%) & GUVI Python Certifications.',
  },
  {
    year: '2025',
    description:
      'Frontend Developer Internship at Cognifyz Technologies & NPTEL Python for Data Science (Elite + Silver).',
  },
  {
    year: '2026',
    description:
      'Frontend Developer Internship at Shine Craft Technologies, NPTEL Cloud Computing & AI Certifications, and Internal Hackathon 2026.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    iconClass: 'fas fa-code',
    title: 'Frontend Development',
    description: 'Responsive, Modern, Pixel Perfect, Interactive Websites with HTML, CSS, JS & React.',
  },
  {
    iconClass: 'fas fa-server',
    title: 'Backend Development',
    description: 'Python, Flask, REST APIs, Secure Authentication, & Efficient Server Architecture.',
  },
  {
    iconClass: 'fas fa-database',
    title: 'Database Design',
    description: 'MySQL, SQLite, MongoDB, Schema Optimization & CRUD Operations.',
  },
  {
    iconClass: 'fas fa-cloud',
    title: 'Cloud & DevOps',
    description: 'AWS, Docker, Cloud Deployment, Hosting, & CI/CD Fundamentals.',
  },
  {
    iconClass: 'fas fa-robot',
    title: 'AI Applications',
    description: 'Gemini AI, OpenAI Integration, Intelligent Chatbots & Process Automation.',
  },
  {
    iconClass: 'fas fa-mobile-screen',
    title: 'Responsive UI/UX Design',
    description: 'Desktop, Tablet, & Mobile Friendly High-Performance Interfaces.',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Programming Languages',
    headerIconClass: 'fa-solid fa-code',
    type: 'bars',
    bars: [
      { name: 'Python', iconClass: 'fa-brands fa-python skill-icon-sm', percentage: 90 },
      { name: 'Java', iconClass: 'fa-brands fa-java skill-icon-sm', percentage: 80 },
      { name: 'JavaScript', iconClass: 'fa-brands fa-js skill-icon-sm', percentage: 85 },
      { name: 'C', iconClass: 'fa-solid fa-c skill-icon-sm', percentage: 75 },
    ],
  },
  {
    title: 'Frontend',
    headerIconClass: 'fa-solid fa-desktop',
    type: 'bars',
    bars: [
      { name: 'HTML', iconClass: 'fa-brands fa-html5 skill-icon-sm', percentage: 95 },
      { name: 'CSS', iconClass: 'fa-brands fa-css3-alt skill-icon-sm', percentage: 90 },
      { name: 'Bootstrap', iconClass: 'fa-brands fa-bootstrap skill-icon-sm', percentage: 85 },
      { name: 'React', iconClass: 'fa-brands fa-react skill-icon-sm', percentage: 85 },
    ],
  },
  {
    title: 'Backend',
    headerIconClass: 'fa-solid fa-server',
    type: 'bars',
    bars: [
      { name: 'Flask', iconClass: 'fa-solid fa-flask skill-icon-sm', percentage: 88 },
      { name: 'REST APIs', iconClass: 'fa-solid fa-network-wired skill-icon-sm', percentage: 85 },
      { name: 'CRUD Systems', iconClass: 'fa-solid fa-cubes skill-icon-sm', percentage: 90 },
    ],
  },
  {
    title: 'Databases',
    headerIconClass: 'fa-solid fa-database',
    type: 'bars',
    bars: [
      { name: 'MySQL', iconClass: 'fa-solid fa-database skill-icon-sm', percentage: 85 },
      { name: 'SQLite', iconClass: 'fa-solid fa-server skill-icon-sm', percentage: 85 },
      { name: 'MongoDB', iconClass: 'fa-solid fa-leaf skill-icon-sm', percentage: 78 },
    ],
  },
  {
    title: 'DevOps & Tools',
    headerIconClass: 'fa-solid fa-screwdriver-wrench',
    type: 'badges',
    badges: [
      { name: 'Docker', iconClass: 'fa-brands fa-docker' },
      { name: 'Git', iconClass: 'fa-brands fa-git-alt' },
      { name: 'GitHub', iconClass: 'fa-brands fa-github' },
      { name: 'Canva', iconClass: 'fa-solid fa-palette' },
    ],
  },
  {
    title: 'Core Concepts',
    headerIconClass: 'fa-solid fa-brain',
    type: 'badges',
    badges: [
      { name: 'OOP', iconClass: 'fa-solid fa-cubes' },
      { name: 'DBMS', iconClass: 'fa-solid fa-database' },
      { name: 'Data Structures & Algorithms', iconClass: 'fa-solid fa-diagram-project' },
      { name: 'Artificial Intelligence', iconClass: 'fa-solid fa-robot' },
    ],
  },
  {
    title: 'Soft Skills',
    headerIconClass: 'fa-solid fa-users',
    type: 'badges',
    badges: [
      { name: 'Problem Solving', iconClass: 'fa-solid fa-lightbulb' },
      { name: 'Debugging', iconClass: 'fa-solid fa-bug' },
      { name: 'Teamwork', iconClass: 'fa-solid fa-people-group' },
      { name: 'Communication', iconClass: 'fa-solid fa-comments' },
      { name: 'Leadership', iconClass: 'fa-solid fa-crown' },
    ],
  },
  {
    title: 'Languages Known',
    headerIconClass: 'fa-solid fa-language',
    type: 'badges',
    badges: [
      { name: 'English (Read, Write, Speak)', iconClass: 'fa-solid fa-globe' },
      { name: 'Tamil (Mother Tongue)', iconClass: 'fa-solid fa-comments' },
    ],
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    period: '2023 - 2027',
    degree: 'Bachelor of Technology in Computer Science and Engineering',
    institution: 'Rajiv Gandhi College of Engineering & Technology, Puducherry',
    details: '2023-27 Batch • CGPA: 8.84 / 10',
  },
  {
    period: '2023',
    degree: '12th Standard (HSC)',
    institution: 'Achariya Siksha Mandir Hr. Sec. School, Puducherry',
    details: 'Year of Passing: 2023 • Percentage: 81%',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    iconClass: 'fa-solid fa-robot',
    tag: 'AI & Web App',
    title: 'AI-Based Portfolio Builder',
    techStack: ['Flask', 'SQLite', 'Jinja', 'Render'],
    description:
      'AI-powered portfolio generation system supporting dynamic portfolio creation, customizable layouts, and admin management with CRUD operations.',
    features: [
      'AI Dynamic Portfolio Generation',
      'Admin Dashboard with Full CRUD',
      'SQLite Database & Jinja Engine',
      'Deployed on Render Cloud',
    ],
    liveUrl: 'https://portfolio-builder-gir9.onrender.com',
    codeUrl: 'https://github.com/harish-t24/Portfolio_Builder',
    codeLabel: 'Code',
  },
  {
    iconClass: 'fa-solid fa-chart-line',
    tag: 'Academic Web App',
    title: 'CGPA Calculator with Admin Dashboard',
    techStack: ['Python', 'Flask', 'SQLite', 'Chart.js', 'openpyxl'],
    description:
      'Built a CGPA calculator for Pondicherry University students with semester-wise GPA calculation and Excel export functionality, automating calculations to reduce manual effort.',
    features: [
      'Semester-wise GPA & CGPA Calculation',
      'Excel Export via openpyxl',
      'Analytics & Chart.js Dashboard',
      'Automated Calculations & Accuracy',
    ],
    liveUrl: 'http://Aatishash.pythonanywhere.com',
    codeUrl: 'https://github.com/harish-t24/PU_CGPA_calculator',
    codeLabel: 'Code',
  },
  {
    iconClass: 'fa-solid fa-graduation-cap',
    tag: 'AI & Career Platform',
    title: 'AI-Powered Placement Preparation Portal',
    techStack: ['Flask', 'Gemini AI', 'SQLAlchemy', 'ReportLab', 'Bootstrap'],
    description:
      'Developed a Full-Stack Web application with aptitude tests, coding challenges, interview evaluation, resume analysis, career guidance, and performance tracking.',
    features: [
      'Gemini AI Interview & Career Guidance',
      'Resume Analysis & Performance Scoring',
      'Interactive Coding Challenges & Tests',
      'ReportLab Automated PDF Reports',
    ],
    liveUrl: 'https://ai-powered-placement-preparation-and.onrender.com',
    codeUrl: 'https://github.com/harish-t24/AI-Powered-Placement-Preparation-and-Career-Guidance-Portal',
    codeLabel: 'Code',
  },
  {
    iconClass: 'fa-solid fa-ticket',
    tag: 'Full Stack & Mobile',
    title: 'Tripgo: Ticket Reservation System',
    techStack: ['Django', 'Flutter', 'Dart', 'PostgreSQL', 'REST API'],
    description:
      'Developed a full-stack bus and railway ticket reservation platform with real-time seat selection, mock payments, and QR-based e-ticket generation.',
    features: [
      'Bus & Railway Ticket Reservation',
      'Real-time Seat Layout & Selection',
      'Integrated Mock Payment Flow',
      'Automated QR-Based E-Ticket Generation',
    ],
    codeUrl: 'https://github.com/harish-t24/TripGo',
    codeLabel: 'View Code on GitHub',
  },
  {
    iconClass: 'fa-solid fa-shield-halved',
    tag: 'AI & Edge Networks',
    title: 'Intelligent & Secure Task Scheduling',
    techStack: ['Python', 'Java', 'AI', 'Genetic Algorithm', 'Digital Twin', 'Edge (MEC)'],
    description:
      'Developed a privacy-aware task scheduling framework using AI, Digital Twin, and Edge Computing to enhance data security, reduce latency, and improve energy efficiency in IoT environments.',
    features: [
      'Privacy-Preserving Scheduling Framework',
      'Genetic Algorithm AI Optimization',
      'Digital Twin & Mobile Edge Computing',
      'M/M/1 Queueing Model Latency Reduction',
    ],
    codeUrl: 'https://github.com/Kailasanathan-06/capstone-project',
    codeLabel: 'View Code on GitHub',
  },
  {
    iconClass: 'fa-solid fa-chalkboard-user',
    tag: 'Hackathon Project',
    title: 'Smart Curriculum Web Application',
    techStack: ['Python', 'Web App', 'Attendance System', 'Automation'],
    description:
      'Demonstrated at Internal Hackathon 2026. An automated curriculum management and smart attendance web application designed to streamline academic records and student performance tracking.',
    features: [
      'Demonstrated in Internal Hackathon 2026',
      'Smart Attendance & Record Tracking',
      'Curriculum & Course Workflow Management',
      'Responsive & Secure Web Application',
    ],
    codeUrl: 'https://github.com/harish-t24/SMART-ATTENDANCE',
    codeLabel: 'View Code on GitHub',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Frontend Developer – Internship',
    company: 'Shine Craft Technologies',
    period: 'March 2026 – September 2026',
    bullets: [
      {
        text: 'Executed functional test cases on a Gold Loan web application with the testing team.',
      },
      {
        boldPrefix: 'Feedback Form Website:',
        text: 'Designed a responsive React-based Feedback Form application with reusable UI components, enhancing accessibility and user experience.',
      },
      {
        boldPrefix: 'File Management System Desktop Application:',
        text: 'Built a desktop-based File Management System using Flask and Electron with CRUD functionality, improving record organization and reducing manual effort by approximately 50%.',
      },
      {
        boldPrefix: 'Letterhead Generator:',
        text: 'Developed a web-based letterhead generator application for creating professional documents with customizable templates and PDF download functionality.',
      },
    ],
    techTags: ['React', 'Flask', 'Electron', 'CRUD', 'Functional Testing', 'PDF Generation'],
    certificateUrl: 'Shinecraft Internship Certificate.pdf',
    certificateLabel: 'View Certificate',
  },
  {
    role: 'Frontend Developer – Internship',
    company: 'Cognifyz Technologies',
    period: 'July 2025 – August 2025',
    bullets: [
      {
        text: 'Developed responsive web interfaces using HTML, CSS, and JavaScript based on project requirements.',
      },
      {
        text: 'Integrated REST APIs to retrieve and display dynamic application data.',
      },
      {
        text: 'Implemented responsive layouts for cross-device compatibility.',
      },
    ],
    techTags: ['HTML5', 'CSS3', 'JavaScript', 'REST APIs', 'Responsive Design', 'Cross-Device UI'],
    certificateUrl: 'Cognifyz Internship certificate.pdf',
    certificateLabel: 'View Certificate',
  },
];
