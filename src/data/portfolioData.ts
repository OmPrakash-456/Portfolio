export type ProjectStatus = 'Completed' | 'In Progress' | 'Concept';

export interface ProjectGalleryImage {
  src: string;
  caption: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  domain: string;
  status: ProjectStatus;
  statusNote: string;
  description: string;
  problemStatement: string;
  solutionSummary: string;
  technologies: string[];
  features: string[];
  architectureHighlights: string[];
  contextBadge?: string;
  previewImage?: string;
  galleryImages?: ProjectGalleryImage[];
  /** Public GitHub repository URL, or null if not yet published */
  githubUrl: string | null;
  /** Live deployment URL, or null if not deployed */
  liveDemoUrl: string | null;
  /** Optional architecture diagram image/URL, or null if none exists */
  architectureDiagramUrl?: string | null;
  accentColor: 'blue' | 'purple' | 'cyan' | 'indigo';
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  iconName: 'code' | 'brain' | 'cpu' | 'globe' | 'wrench' | 'database';
  skills: {
    name: string;
    note?: string;
  }[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  isCompanyPlaceholder?: boolean;
  project: string;
  startDate: string;
  endDate: string;
  duration: string;
  location: string;
  statusNote: string;
  responsibilities: {
    text: string;
    confirmed: boolean;
  }[];
  achievements: string[];
  technologies: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  academicStatus: string;
  admissionYear: string;
  graduationYear: string;
  cgpa: string;
  isCurrent?: boolean;
  highlights: string[];
}

export interface CredentialItem {
  id: string;
  category:
    | 'AI'
    | 'Machine Learning'
    | 'Python'
    | 'Generative AI'
    | 'Hackathons'
    | 'Technical Workshops'
    | 'Academic Achievements';
  title: string;
  issuer: string;
  date: string;
  description: string;
  credentialUrl: string | null;
  isPlaceholder: boolean;
}

/**
 * ============================================================================
 * CENTRALIZED PORTFOLIO CONFIGURATION
 * Edit this file to update personal links, placeholders, projects, and resume.
 * ============================================================================
 */
export const portfolioData = {
  personal: {
    name: 'Om Prakash R',
    displayName: 'OM PRAKASH R',
    monogram: 'OP',
    professionalTitle:
      'Aspiring AI Engineer | Generative AI | Machine Learning | AI Automation',
    headline: 'Building Intelligent Solutions with AI and Code.',
    subtitle:
      'Aspiring AI Engineer passionate about Generative AI, Machine Learning, AI Agents, and intelligent automation.',
    location: 'Tiruchirappalli, Tamil Nadu, India',
    academicStatus: 'Third-year B.E. AI & Data Science Student',
    college: 'Saranathan College of Engineering',
    availabilityBadge: 'Open to AI Engineering Internships & Collaborations',
    /**
     * Place your headshot at `public/profile.jpg` and set this to `'/profile.jpg'`.
     * Keep `null` to display the geometric monogram placeholder.
     */
    profileImageUrl: null as string | null,
    professionalIntroduction:
      'I am an Artificial Intelligence and Data Science engineering student passionate about developing intelligent applications, exploring Generative AI, and building software solutions that solve real-world problems. I enjoy experimenting with AI models, developing automation systems, and learning emerging technologies.',
    aboutParagraphs: [
      'Currently in my third year of B.E. Artificial Intelligence and Data Science at Saranathan College of Engineering, Tiruchirappalli, I focus on bridging foundational machine learning concepts with practical software engineering.',
      'My learning journey centers on understanding how machine learning and deep learning models operate under the hood while building hands-on prototypes across computer vision, document intelligence, and privacy-first local LLM workflows.',
      'Beyond academics, I enjoy experimenting with local models through Ollama (Llama and Qwen), exploring agentic automation patterns, and honing problem-solving discipline through continuous coding practice.',
    ],
    focusAreas: [
      'Developing practical AI applications',
      'Exploring local AI models & privacy-conscious systems',
      'Building intelligent automation systems',
      'Understanding how machine learning models work',
      'Creating software that solves real-world problems',
    ],
    interests: [
      'Artificial Intelligence',
      'Generative AI',
      'Machine Learning',
      'Deep Learning',
      'AI Agents',
      'AI Automation',
      'Computer Vision',
      'Local LLMs',
      'Full-Stack Development',
    ],
    personalSideNote: 'Outside engineering: Karate, Keyboard playing, Drawing, and Writing.',
  },

  contact: {
    /**
     * Gmail contact address (enables mailto: links and copy-email button).
     */
    email: 'omprakash91446@gmail.com',
    /** Connected GitHub profile */
    githubUrl: 'https://github.com/OmPrakash-456',
    isGithubPlaceholder: false,
    /** Connected LinkedIn profile */
    linkedinUrl: 'https://www.linkedin.com/in/om-prakash-6ba4a0328/',
    isLinkedinPlaceholder: false,
    /** Path to downloadable resume PDF in `public/` */
    resumeUrl: '/Om_Prakash_R_Resume.pdf',
    resumeFileName: 'Om_Prakash_R_Resume.pdf',
    /**
     * Optional serverless form endpoint (e.g. Formspree 'https://formspree.io/f/xxxxxxx'
     * or Web3Forms). Keep null when no backend is connected.
     */
    formEndpoint: null as string | null,
  },

  skills: [
    {
      id: 'programming',
      title: 'Programming',
      subtitle: 'Core languages for algorithms, scripting, and systems',
      iconName: 'code',
      skills: [{ name: 'Python' }, { name: 'C' }, { name: 'PHP' }, { name: 'JavaScript' }],
    },
    {
      id: 'ai-ml',
      title: 'AI & Machine Learning',
      subtitle: 'Model training, computer vision, and intelligent pipelines',
      iconName: 'brain',
      skills: [
        { name: 'Generative AI' },
        { name: 'Machine Learning' },
        { name: 'Computer Vision' },
        { name: 'YOLOv8' },
        { name: 'OpenCV' },
        { name: 'TensorFlow' },
        { name: 'Scikit-learn' },
      ],
    },
    {
      id: 'ai-dev',
      title: 'AI Development & Local LLMs',
      subtitle: 'Local inference, prompt workflows, and agentic systems',
      iconName: 'cpu',
      skills: [
        { name: 'Ollama' },
        { name: 'Llama' },
        { name: 'Qwen' },
        { name: 'AI Agents' },
        { name: 'Local LLM Experimentation' },
      ],
    },
    {
      id: 'web',
      title: 'Web Development',
      subtitle: 'Full-stack APIs and responsive user interfaces',
      iconName: 'globe',
      skills: [
        { name: 'HTML' },
        { name: 'TailwindCSS' },
        { name: 'React' },
        { name: 'Flask' },
        { name: 'FastAPI' },
      ],
    },
    {
      id: 'tools',
      title: 'Developer Tools',
      subtitle: 'Environments, version control, and containerization',
      iconName: 'wrench',
      skills: [
        { name: 'VS Code' },
        { name: 'Jupyter Notebook' },
        { name: 'Google Colab' },
        { name: 'Git' },
        { name: 'GitHub' },
        { name: 'Docker' },
      ],
    },
    {
      id: 'database',
      title: 'Database & Analytics',
      subtitle: 'Relational storage and analytical visualization',
      iconName: 'database',
      skills: [{ name: 'MySQL' }, { name: 'Power BI' }, { name: 'Chart.js' }],
    },
  ] as SkillCategory[],

  projects: [
    {
      id: 'arise-smart-dining-system',
      title: 'ARISE — Smart Dining System (SDS)',
      subtitle: 'Full-Stack Restaurant Ordering, Kitchen Chef & Food Waste Analytics App',
      domain: 'Full-Stack Web · PHP · MySQL · Analytics',
      status: 'Completed',
      contextBadge: 'GitHub: OmPrakash-456/SDS-WEB · MIT License',
      statusNote:
        'Publicly available on GitHub with PHP 8.2+ backend, MySQL schema (arise.sql), AJAX polling endpoints, README documentation, and desktop UI screenshots. Designed for local PHP/MySQL server hosting (XAMPP/WAMP).',
      description:
        'A full-featured restaurant web application built with PHP, MySQL, TailwindCSS, and JavaScript that streamlines dining room ordering with a customer portal, real-time kitchen chef dashboard, instant UPI QR payments, and food waste analytics.',
      problemStatement:
        'Manual restaurant dining room ordering creates friction between table orders, kitchen preparation tracking, payment checkout, and visibility into daily food waste.',
      solutionSummary:
        'Built a three-module web platform: a widescreen customer ordering portal with 5-second AJAX status polling, a live kitchen chef Kanban & inventory dashboard, and a Chart.js food waste analytics dashboard backed by MySQL.',
      technologies: ['PHP', 'MySQL', 'TailwindCSS', 'JavaScript', 'Chart.js', 'HTML5'],
      features: [
        'Interactive table selection (Tables 1–10) & live menu filtering',
        'Instant UPI QR payment generation & Cash/Card options',
        'Live order progress timeline via 5-second AJAX polling',
        'Kitchen chef Kanban dashboard & menu inventory controls',
        'Food waste logger with Chart.js Stacked Bar & Donut charts',
        'Financial waste loss metrics & CSV data export',
      ],
      architectureHighlights: [
        'Customer Ordering Portal (index.php) & AJAX JSON endpoints (get_menu.php, get_order_status.php)',
        'Kitchen Chef Dashboard (chef.php) with 10-second live refresh and stock/status APIs',
        'Food Waste Analytics (log_waste.php) & relational MySQL database schema (arise.sql)',
      ],
      previewImage: '/projects/sds-web/02_main_ordering_cart.png',
      galleryImages: [
        {
          src: '/projects/sds-web/02_main_ordering_cart.png',
          caption: 'Main Ordering Portal & Table Bill Summary',
        },
        {
          src: '/projects/sds-web/01_table_selection.png',
          caption: 'Desktop Table Selection Interface',
        },
        {
          src: '/projects/sds-web/03_browse_menu_modal.png',
          caption: 'Widescreen Menu Portal & Category Filters',
        },
        {
          src: '/projects/sds-web/04_payment_modal.png',
          caption: 'Instant UPI QR Payment Modal',
        },
        {
          src: '/projects/sds-web/05_active_order_tracking.png',
          caption: 'Live Order Tracking Timeline',
        },
        {
          src: '/projects/sds-web/06_chef_dashboard.png',
          caption: 'Kitchen Chef Kanban Dashboard',
        },
      ],
      githubUrl: 'https://github.com/OmPrakash-456/SDS-WEB',
      liveDemoUrl: null,
      architectureDiagramUrl: null,
      accentColor: 'cyan',
    },
    {
      id: 'underwater-debris-detection',
      title: 'AI-Based Underwater Debris Detection',
      subtitle: 'Side-Scan Sonar Computer Vision & Geospatial Mapping System',
      domain: 'Artificial Intelligence · Computer Vision · Ocean Tech',
      status: 'Concept',
      contextBadge: 'Problem Statement Reference: SIH 26057',
      statusNote:
        'System design and computer vision pipeline concept aligned with Smart India Hackathon problem statement 26057. Model training benchmarks and a public GitHub repository have not been published yet.',
      description:
        'An AI-powered system designed to detect man-made debris on the ocean floor using Side-Scan Sonar images.',
      problemStatement:
        'Manually inspecting Side-Scan Sonar (SSS) imagery for marine debris across vast ocean survey logs is slow and error-prone under noisy acoustic conditions.',
      solutionSummary:
        'A proposed computer vision pipeline that preprocesses sonar captures, runs YOLOv8 object detection with shadow/shape filtering, tags detections with coordinates, and surfaces findings on a Leaflet dashboard.',
      technologies: ['Python', 'YOLOv8', 'OpenCV', 'Flask', 'FastAPI', 'React', 'Leaflet'],
      features: [
        'Sonar image processing & normalization',
        'Underwater debris detection via YOLOv8',
        'AI confidence scores with shadow/shape filtering',
        'Geographical location tagging (latitude & longitude)',
        'Interactive Leaflet map dashboard',
        'Automated detection report generation',
      ],
      architectureHighlights: [
        'Ingestion layer for Side-Scan Sonar frames and navigation log metadata',
        'OpenCV preprocessing pipeline for acoustic noise reduction',
        'REST inference backend (Flask / FastAPI) feeding a React + Leaflet map UI',
      ],
      githubUrl: null,
      liveDemoUrl: null,
      architectureDiagramUrl: null,
      accentColor: 'blue',
    },
    {
      id: 'banking-fraud-detection',
      title: 'AI-Powered Banking Fraud Detection',
      subtitle: 'Transaction Risk Scoring & Behavioural Classification Architecture',
      domain: 'Artificial Intelligence · FinTech · Cybersecurity',
      status: 'Concept',
      statusNote:
        'System architecture and machine learning classification concept. Dataset evaluation benchmarks, live API deployment, and public repository are not yet published.',
      description:
        'An intelligent fraud detection system that analyses banking transactions and identifies suspicious activities.',
      problemStatement:
        'Static rule-based banking filters struggle to keep pace with evolving fraudulent transaction patterns and generate high false-positive alerts.',
      solutionSummary:
        'A proposed ML scoring engine combining XGBoost and Scikit-learn feature pipelines with MySQL transaction history and a FastAPI risk-classification endpoint.',
      technologies: ['Python', 'Machine Learning', 'XGBoost', 'Scikit-learn', 'MySQL', 'FastAPI'],
      features: [
        'Transaction amount & location anomaly analysis',
        'Customer behaviour & device/login activity profiling',
        'Real-time fraud risk score generation',
        'Suspicious transaction detection alerts',
        'Three-tier classification: Safe (Allow), Suspicious (Verify), Fraud (Block)',
      ],
      architectureHighlights: [
        'Feature engineering pipeline over historical MySQL transaction records',
        'Gradient-boosted classification (XGBoost) paired with Scikit-learn preprocessing',
        'FastAPI scoring service returning calibrated risk tier decisions',
      ],
      githubUrl: null,
      liveDemoUrl: null,
      architectureDiagramUrl: null,
      accentColor: 'blue',
    },
    {
      id: 'local-ai-assistant-jarvis',
      title: 'Local AI Assistant — JARVIS',
      subtitle: 'Privacy-First Desktop Assistant Powered by Local LLMs',
      domain: 'Generative AI · AI Agents · Desktop Automation',
      status: 'In Progress',
      statusNote:
        'Ongoing local experimentation: an initial Tkinter desktop prototype with Ollama (Llama / Qwen) was explored and is being debugged before public repository release.',
      description:
        'A personal AI assistant concept designed to use locally running language models for intelligent interaction and desktop automation.',
      problemStatement:
        'Cloud-dependent AI assistants raise privacy concerns and require constant connectivity, limiting offline desktop automation.',
      solutionSummary:
        'An extensible Python assistant architecture connecting local Ollama models (Llama, Qwen) to desktop command routing and a Tkinter interface.',
      technologies: ['Python', 'Ollama', 'Llama', 'Qwen', 'Tkinter'],
      features: [
        'Local AI model integration via Ollama (Llama & Qwen)',
        'Voice interaction concept for hands-free prompts',
        'Desktop automation & system command execution',
        'Modular, extensible assistant skill architecture',
      ],
      architectureHighlights: [
        'Zero-cloud local inference loop using Ollama REST runtime',
        'Command parser separating conversational responses from OS automation triggers',
        'Lightweight Tkinter desktop client (under active debugging & iteration)',
      ],
      githubUrl: null,
      liveDemoUrl: null,
      architectureDiagramUrl: null,
      accentColor: 'purple',
    },
    {
      id: 'compliance-document-review',
      title: 'AI Compliance Document Review App',
      subtitle: 'PII Masking, Disclosure Validation & Human-in-the-Loop Inspection',
      domain: 'Document Intelligence · Responsible AI · FinTech Compliance',
      status: 'In Progress',
      statusNote:
        'Scoped across three modules (PII Security & Masking, AI Compliance Inspection, Rules Engine & Evaluation) for internship work. Implementation verification and public release are pending.',
      description:
        'An AI-powered application designed to inspect financial documents, detect personally identifiable information, and identify potentially misleading claims or missing disclosures.',
      problemStatement:
        'Financial compliance reviews require checking sensitive documents for exposed PII, unsupported claims, and missing regulatory disclosures without leaking confidential data.',
      solutionSummary:
        'A multi-stage document review workflow combining Presidio and spaCy for PII masking, rule-based and AI-assisted claim checks, and human compliance officer sign-off.',
      technologies: ['Python', 'Streamlit', 'FastAPI', 'Presidio', 'spaCy', 'SQLite', 'PyPDF'],
      features: [
        'PDF, DOCX, and TXT document uploads',
        'Automated document text extraction',
        'PII detection and masking (names, phones, emails, accounts)',
        'AI compliance inspection & rule validation',
        'Violation highlighting against source text',
        'Human-in-the-loop compliance officer review',
      ],
      architectureHighlights: [
        'Module 1: PII Security & Masking using Microsoft Presidio + spaCy NER',
        'Module 2: AI Compliance Inspection grounding findings against original text',
        'Module 3: Rules Engine & SQLite audit trail for human review decisions',
      ],
      githubUrl: null,
      liveDemoUrl: null,
      architectureDiagramUrl: null,
      accentColor: 'indigo',
    },
  ] as ProjectItem[],

  experience: [
    {
      id: 'ai-dev-intern',
      role: 'AI Development Intern',
      company: '[Company Name — Editable Placeholder]',
      isCompanyPlaceholder: true,
      project: 'AI Compliance Document Review Application',
      startDate: '9 November 2026',
      endDate: '[End Date / Present — Editable]',
      duration: '[Duration — e.g., X Months — Editable]',
      location: '[Location / Remote — Editable]',
      statusNote:
        'Update company name, end date, and mark responsibilities as verified once features are implemented and tested.',
      responsibilities: [
        {
          text: 'Worked on the architecture and development of an AI-powered compliance document review application.',
          confirmed: false,
        },
        {
          text: 'Explored document text extraction workflows across PDF, DOCX, and TXT formats.',
          confirmed: false,
        },
        {
          text: 'Studied personally identifiable information (PII) detection and masking using Presidio and spaCy.',
          confirmed: false,
        },
        {
          text: 'Explored AI-assisted compliance inspection, rule validation, and human-in-the-loop review concepts.',
          confirmed: false,
        },
      ],
      achievements: [
        '[Add measurable achievement after implementation & testing — e.g., Verified PII masking accuracy on test documents]',
        '[Add deliverable outcome — e.g., Completed end-to-end review dashboard prototype]',
      ],
      technologies: ['Python', 'Streamlit', 'FastAPI', 'Presidio', 'spaCy', 'SQLite', 'PyPDF'],
    },
  ] as ExperienceItem[],

  education: [
    {
      id: 'be-aids',
      degree: 'B.E. Artificial Intelligence and Data Science',
      institution: 'Saranathan College of Engineering',
      location: 'Tiruchirappalli, Tamil Nadu, India',
      academicStatus: 'Third Year (Undergraduate)',
      admissionYear: '[Admission Year — e.g., 2024]',
      graduationYear: '[Expected Graduation — e.g., 2028]',
      cgpa: '[CGPA — Editable Placeholder]',
      isCurrent: true,
      highlights: [
        'Core focus on Machine Learning, Deep Learning, Data Science, and Software Engineering.',
        'Hands-on exploration of Computer Vision (YOLOv8, OpenCV), Generative AI, and Local LLMs.',
        'Built and documented full-stack web software using PHP, MySQL, TailwindCSS, and JavaScript.',
      ],
    },
    {
      id: 'hsc',
      degree: 'Higher Secondary Education',
      institution: 'St. James Matric Higher Secondary School',
      location: 'Tiruchirappalli, Tamil Nadu, India',
      academicStatus: 'Completed',
      admissionYear: '[Year]',
      graduationYear: '[Year]',
      cgpa: '[Percentage — Optional]',
      isCurrent: false,
      highlights: ['Completed higher secondary schooling with a foundation in Mathematics and Science.'],
    },
    {
      id: 'primary',
      degree: 'Primary & Middle School Education',
      institution: 'Shakespeare Matriculation School',
      location: 'Tiruchirappalli, Tamil Nadu, India',
      academicStatus: 'Completed',
      admissionYear: '[Year]',
      graduationYear: '[Year]',
      cgpa: '',
      isCurrent: false,
      highlights: ['Early schooling foundation.'],
    },
  ] as EducationItem[],

  credentials: [
    {
      id: 'cert-ai',
      category: 'AI',
      title: '[AI Certification Title — Editable]',
      issuer: '[Issuing Organization — e.g., DeepLearning.AI / NPTEL / Coursera]',
      date: '[Month Year]',
      description:
        'Placeholder for a verified Artificial Intelligence certification. Replace with exact course title, credential ID, and link once completed.',
      credentialUrl: null,
      isPlaceholder: true,
    },
    {
      id: 'cert-ml',
      category: 'Machine Learning',
      title: '[Machine Learning Certification Title — Editable]',
      issuer: '[Issuing Organization]',
      date: '[Month Year]',
      description:
        'Placeholder for a verified Machine Learning certification covering supervised/unsupervised learning and model evaluation.',
      credentialUrl: null,
      isPlaceholder: true,
    },
    {
      id: 'cert-python',
      category: 'Python',
      title: '[Python Programming Certification — Editable]',
      issuer: '[Issuing Organization]',
      date: '[Month Year]',
      description:
        'Placeholder for a verified Python certification demonstrating programming and data handling skills.',
      credentialUrl: null,
      isPlaceholder: true,
    },
    {
      id: 'cert-genai',
      category: 'Generative AI',
      title: '[Generative AI Certification Title — Editable]',
      issuer: '[Issuing Organization]',
      date: '[Month Year]',
      description:
        'Placeholder for a verified Generative AI / LLM development certification.',
      credentialUrl: null,
      isPlaceholder: true,
    },
    {
      id: 'hackathon-1',
      category: 'Hackathons',
      title: '[Hackathon Participation / SIH Update — Editable]',
      issuer: '[Event / Organizer — e.g., Smart India Hackathon]',
      date: '[Month Year]',
      description:
        'Placeholder to document hackathon participation, team role, problem statement (e.g., SIH 26057), and verified outcomes.',
      credentialUrl: null,
      isPlaceholder: true,
    },
    {
      id: 'workshop-1',
      category: 'Technical Workshops',
      title: '[Technical Workshop / Seminar — Editable]',
      issuer: '[College / Technical Community]',
      date: '[Month Year]',
      description:
        'Placeholder for hands-on AI, Computer Vision, or Full-Stack technical workshops attended.',
      credentialUrl: null,
      isPlaceholder: true,
    },
    {
      id: 'academic-1',
      category: 'Academic Achievements',
      title: '[Academic Achievement / Merit Award — Editable]',
      issuer: 'Saranathan College of Engineering',
      date: '[Year]',
      description:
        'Placeholder for academic honors, paper presentations, or departmental recognitions.',
      credentialUrl: null,
      isPlaceholder: true,
    },
  ] as CredentialItem[],
};
