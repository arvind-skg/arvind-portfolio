export type ProjectCategory =
  | 'All'
  | 'Full Stack'
  | 'AI/ML'
  | 'Web'
  | 'Geospatial'
  | 'Security'
  | 'Sustainability';

export interface ProjectArchitectureStep {
  label: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  role: string;
  period?: string;
  tier: 'featured' | 'secondary';
  categories: Exclude<ProjectCategory, 'All'>[];
  tech: string[];
  images: string[];
  summary: string;
  problem: string;
  solution: string;
  contribution: string;
  features: string[];
  architecture: ProjectArchitectureStep[];
  learnings: string;
  award?: string;
  integrityNote?: string;
  githubUrl?: string;
  liveUrl?: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  type: string;
  highlights: string[];
  tags: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  score: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
}

export interface AchievementItem {
  title: string;
  context: string;
  year: string;
  detail: string;
}

export const PROFILE = {
  name: 'Arvind S.K',
  fullName: 'Arvind S K',
  headline: 'Building meaningful software with code, intelligence, and creativity.',
  role: 'Information Technology Undergraduate & Full-Stack Developer',
  affiliation: 'SRM Institute of Science and Technology, Ramapuram, Chennai',
  location: 'Chennai, Tamil Nadu, India',
  email: 'skarvind10@gmail.com',
  phone: '6383345962',
  github: 'https://github.com/arvind-skg',
  linkedin: 'https://www.linkedin.com/in/arvind-sk-b4688a292/',
  resumePath: '/Arvind_SK_Resume.pdf',
  summary:
    'Information Technology undergraduate with hands-on experience in full-stack web development, machine learning integration, and UI/UX design. I lead and build AI-powered, database-driven, and interactive web systems—from geospatial heritage platforms and cryptographic audit trails to sustainability engineering tools.',
};

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Full Stack',
  'AI/ML',
  'Web',
  'Geospatial',
  'Security',
  'Sustainability',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'geothamizh',
    title: 'GeoThamizh',
    subtitle: 'AI-Powered Tamil Cultural Heritage Mapping Platform',
    role: 'Team Lead / Primary Developer',
    tier: 'featured',
    categories: ['Full Stack', 'AI/ML', 'Geospatial', 'Web'],
    tech: ['React.js', 'Vite', 'Leaflet', 'Web Speech API', 'Geolocation API'],
    images: [
      '/images/Geothamizh1.png',
      '/images/Geothamizh2.png',
      '/images/Geothamizh3.png',
      '/images/Geothamizh4.png',
      '/images/Geothamizh5.png',
    ],
    award:
      'Special Mention — AUREX’26 CICT Classical Tamil Hackathon (Track 06: Open Innovation), Team Alpha Deck (₹5,000 team cash prize)',
    summary:
      'An interactive cultural heritage discovery platform featuring 28+ Tamil heritage sites across historical periods, combining geospatial mapping, GPS discovery, an AI heritage guide, multilingual support, and audio narration.',
    problem:
      'Rich Tamil historical and architectural heritage sites are often documented in fragmented academic or static text resources, making spatial exploration, chronological context, and accessible audio-guided discovery difficult for students and travelers.',
    solution:
      'Built an interactive Leaflet-powered mapping platform with curated historical timelines, GPS-based nearby site discovery, multilingual UI switching, curated travel itineraries, and browser-native Web Speech API audio narration.',
    contribution:
      'Served as Team Lead and Primary Developer: architected the React + Vite frontend, integrated Leaflet interactive mapping and Geolocation discovery, implemented Web Speech API audio narration, and coordinated the AUREX’26 hackathon submission.',
    features: [
      '28+ Tamil heritage sites mapped across historical eras',
      'Interactive Leaflet map with era filtering & spatial markers',
      'Live GPS-based proximity discovery for travelers',
      'AI-powered heritage guide with contextual insights',
      'Multilingual interface & Web Speech API audio narration',
      'Historical timeline & curated cultural itineraries',
    ],
    architecture: [
      { label: 'Client UI', detail: 'React.js + Vite SPA with multilingual state' },
      { label: 'Geospatial Layer', detail: 'Leaflet map tiles, custom markers & Browser Geolocation' },
      { label: 'Heritage Intelligence', detail: 'AI Heritage Guide & chronological timeline dataset' },
      { label: 'Accessibility', detail: 'Web Speech API synthesis for hands-free narration' },
    ],
    learnings:
      'Designing for cultural accessibility taught me how spatial interfaces, voice narration, and clean chronological filtering turn static historical data into an engaging exploratory experience.',
    githubUrl: 'https://github.com/arvind-skg/geothamizh',
  },
  {
    id: 'veritasai',
    title: 'VeritasAI',
    subtitle: 'Cryptographic Audit Platform for AI Agents',
    role: 'Team Lead / Primary Developer',
    tier: 'featured',
    categories: ['Full Stack', 'Security', 'AI/ML'],
    tech: [
      'Node.js',
      'TypeScript',
      'PostgreSQL',
      'CooL SDK',
      'SHA-256',
      'Merkle Trees',
      'Ed25519',
      'ML-DSA-65',
    ],
    images: [
      '/images/VeritasAI1.png',
      '/images/VeritasAI2.png',
      '/images/VeritasAI3.png',
    ],
    integrityNote:
      'Hardware TEE attestation in this platform is simulated in software for demonstration and testing; it does not claim actual hardware TEE attestation.',
    summary:
      'A verifiable audit evidence platform for consequential AI-agent actions, providing tamper-evident audit trails, cryptographic verification receipts, offline verification, attack simulation, and compliance evidence.',
    problem:
      'As autonomous AI agents execute consequential actions across APIs and databases, standard application logs can be altered or disputed without cryptographic proof of integrity or provenance.',
    solution:
      'Engineered an audit pipeline that hashes agent action payloads with SHA-256, batches records into Merkle Trees, signs receipts using Ed25519 and post-quantum ML-DSA-65 signatures, and supports offline verification and attack simulation.',
    contribution:
      'Led system architecture and full-stack TypeScript/Node.js implementation, PostgreSQL audit schema design, cryptographic receipt generation/verification flows, and attack simulation tooling.',
    features: [
      'Tamper-evident SHA-256 & Merkle Tree audit chains',
      'Dual signature receipts (Ed25519 + ML-DSA-65)',
      'Offline receipt verification without server trust',
      'Interactive attack simulation to test log tampering detection',
      'Exportable compliance evidence bundles',
      'PostgreSQL-backed immutable event ledger',
    ],
    architecture: [
      { label: 'Agent Instrumentation', detail: 'CooL SDK captures consequential agent actions' },
      { label: 'Hashing & Batching', detail: 'SHA-256 digests aggregated into Merkle Trees' },
      { label: 'Cryptographic Signing', detail: 'Ed25519 & ML-DSA-65 verifiable receipts' },
      { label: 'Storage & Verifier', detail: 'PostgreSQL ledger + offline verification engine' },
    ],
    learnings:
      'Implementing post-quantum signatures alongside Merkle inclusion proofs deepened my understanding of verifiable logging, key management boundaries, and honest threat modeling.',
    githubUrl: 'https://github.com/arvind-skg/VeritasAI',
  },
  {
    id: 'skillbridge',
    title: 'SkillBridge',
    subtitle: 'Industry–Academia Skill Gap Analytics Platform',
    role: 'Team Lead / Primary Developer',
    tier: 'featured',
    categories: ['Full Stack', 'AI/ML', 'Web'],
    tech: [
      'Django 5',
      'Django REST Framework',
      'React 18',
      'TypeScript',
      'PostgreSQL',
      'scikit-learn',
      'Tailwind CSS',
    ],
    images: [
      '/images/SkillBridge1.png',
      '/images/SkillBridge2.png',
      '/images/SkillBridge3.png',
      '/images/SkillBridge4.png',
    ],
    summary:
      'A multi-portal analytics platform connecting students, academic institutions, and recruiters with ML-driven candidate matching, TF-IDF skill-gap analysis, and personalized learning roadmaps.',
    problem:
      'Students often lack visibility into how their current competencies align with live industry job requirements, while institutions and recruiters struggle to quantify cohort readiness.',
    solution:
      'Created three role-specific portals backed by a Django 5 + DRF API and scikit-learn TF-IDF / weighted matching pipeline that computes skill-gap scores, ranks candidate fit, and generates actionable learning roadmaps.',
    contribution:
      'Led full-stack architecture across Django 5 REST APIs, PostgreSQL relational modeling, scikit-learn TF-IDF & weighted matching logic, and the React 18 + TypeScript + Tailwind frontend.',
    features: [
      'Dedicated Student, Institution, and Recruiter portals',
      'TF-IDF & weighted matching for candidate-role alignment',
      'Automated skill-gap breakdown per target role',
      'Personalized upskilling roadmaps for students',
      'Cohort readiness & placement analytics dashboards',
    ],
    architecture: [
      { label: 'Frontend Portals', detail: 'React 18 + TypeScript + Tailwind CSS' },
      { label: 'API Layer', detail: 'Django 5 + Django REST Framework' },
      { label: 'ML Matching Engine', detail: 'scikit-learn TF-IDF vectorization & weighted scoring' },
      { label: 'Database', detail: 'PostgreSQL relational schema for skills & cohorts' },
    ],
    learnings:
      'Combining deterministic weighted criteria with TF-IDF similarity produced much more explainable candidate-matching results than opaque black-box scoring.',
    githubUrl: 'https://github.com/arvind-skg/Skillbridge',
  },
  {
    id: 'aquaharvest',
    title: 'AquaHarvest',
    subtitle: 'AI-Assisted Rooftop Rainwater Harvesting & Recharge Assessment',
    role: 'Team Lead / Primary Developer',
    tier: 'featured',
    categories: ['Full Stack', 'AI/ML', 'Sustainability', 'Geospatial'],
    tech: [
      'Python',
      'Django',
      'DRF',
      'React',
      'Tailwind CSS',
      'scikit-learn',
      'Three.js',
      'Leaflet',
      'ReportLab',
    ],
    images: [
      '/images/AquaHarvest1.png',
      '/images/AquaHarvest2.png',
      '/images/AquaHarvest3.png',
    ],
    integrityNote:
      'Its Random Forest recommendation model was trained on 5,000 synthetic engineering records for structured feasibility evaluation.',
    summary:
      'An engineering assessment platform for rooftop rainwater harvesting and artificial groundwater recharge, featuring Random Forest method recommendations, tank sizing, 3D visualization, geospatial tagging, and downloadable PDF reports.',
    problem:
      'Property owners and planners rarely have an accessible tool that translates roof area, rainfall, and soil parameters into practical harvesting tank sizes, recharge structures, and engineering reports.',
    solution:
      'Built an end-to-end assessment platform combining deterministic hydrological sizing formulas, a Random Forest classifier trained on 5,000 synthetic engineering records, interactive Leaflet geotagging, Three.js 3D system visualization, and ReportLab PDF generation.',
    contribution:
      'Led backend engineering calculations, Random Forest model training & DRF integration, Three.js 3D visualization, Leaflet mapping, and automated ReportLab PDF report generation.',
    features: [
      'Random Forest recommendations (5,000 synthetic engineering records)',
      'Hydrological engineering calculations & storage tank sizing',
      'Artificial groundwater recharge structure selection',
      'Interactive Leaflet site geotagging',
      'Three.js 3D rainwater harvesting system visualization',
      'Automated PDF engineering reports via ReportLab & assessment history',
    ],
    architecture: [
      { label: 'Interactive Client', detail: 'React + Tailwind + Three.js 3D + Leaflet map' },
      { label: 'Assessment API', detail: 'Django + DRF engineering calculation pipeline' },
      { label: 'ML Advisor', detail: 'scikit-learn Random Forest trained on 5,000 synthetic records' },
      { label: 'Reporting', detail: 'ReportLab server-side PDF engineering report generator' },
    ],
    learnings:
      'Integrating Three.js 3D previews alongside deterministic hydrological math and ML recommendations made technical water-conservation planning intuitive for non-specialists.',
    githubUrl: 'https://github.com/arvind-skg/AquaHarvest',
  },
  {
    id: 'care-corner',
    title: 'Care Corner',
    subtitle: 'Anonymous Peer Support Platform',
    role: 'Individual Developer',
    tier: 'secondary',
    categories: ['Full Stack', 'Web', 'Security'],
    tech: [
      'Python 3.11',
      'Flask 2.3',
      'PostgreSQL 15',
      'HTML',
      'CSS',
      'JavaScript',
      'Argon2',
      'Flask-CORS',
    ],
    images: [
      '/images/Care Corner1.png',
      '/images/Care Corner2.png',
      '/images/Care Corner3.png',
    ],
    summary:
      'An independently built anonymous peer support platform with secure Argon2 authentication, discussion feeds, reactions, comments, private dashboards, admin moderation, engagement tracking, and customizable themes.',
    problem:
      'People seeking peer support often hesitate to share openly when platforms expose real identities or lack safe moderation and privacy controls.',
    solution:
      'Developed a Flask 2.3 and PostgreSQL 15 web application featuring Argon2 password hashing, anonymous posting and commenting, emotional reactions, user dashboards, and admin moderation workflows.',
    contribution:
      'Independently designed and built the entire stack: PostgreSQL schema, Argon2 authentication, REST endpoints with Flask-CORS, moderation controls, and responsive frontend with theme support.',
    features: [
      'Argon2 password hashing & secure session authentication',
      'Anonymous discussion posts, reactions, and comments',
      'Private user dashboard & engagement tracking',
      'Admin content moderation controls',
      'Customizable visual themes',
    ],
    architecture: [
      { label: 'Frontend', detail: 'HTML, CSS, JavaScript with theme switching' },
      { label: 'Backend', detail: 'Python 3.11 + Flask 2.3 + Flask-CORS' },
      { label: 'Security', detail: 'Argon2 password hashing & role-based moderation' },
      { label: 'Database', detail: 'PostgreSQL 15 relational storage' },
    ],
    learnings:
      'Building a complete platform solo reinforced the importance of defensive authentication, clean SQL schema design, and thoughtful moderation ergonomics.',
    githubUrl: 'https://github.com/arvind-skg/care-corner',
  },
  {
    id: 'saferoute',
    title: 'SafeRoute',
    subtitle: 'Safety-Oriented Navigation Application',
    role: 'Team Lead / Primary Developer',
    tier: 'secondary',
    categories: ['Full Stack', 'Geospatial', 'Web'],
    tech: ['React', 'Vite', 'Leaflet', 'Tailwind CSS', 'Node.js', 'Express', 'SQLite'],
    images: [
      '/images/SafeRoute1.png',
      '/images/SafeRoute2.png',
      '/images/SafeRoute3.png',
      '/images/SafeRoute4.png',
      '/images/SafeRoute5.png',
      '/images/SafeRoute6.png',
    ],
    summary:
      'A safety-oriented navigation web application featuring interactive route discovery, live map views, trip logging, and community incident reporting.',
    problem:
      'Standard navigation tools optimize primarily for shortest distance or travel time, overlooking street-level safety context and community-reported hazards.',
    solution:
      'Built a React + Leaflet mapping interface connected to a Node.js/Express and SQLite backend that lets users discover safer routes, log active trips, and submit or view incident reports.',
    contribution:
      'Led application architecture, Leaflet map interactions, Node.js/Express REST API development, and SQLite persistence for trip logs and incident reports.',
    features: [
      'Safety-oriented route discovery & map visualization',
      'Interactive Leaflet mapping with incident overlays',
      'Personal trip logging & status tracking',
      'Community incident reporting workflow',
    ],
    architecture: [
      { label: 'Map UI', detail: 'React + Vite + Leaflet + Tailwind CSS' },
      { label: 'API Server', detail: 'Node.js + Express REST endpoints' },
      { label: 'Persistence', detail: 'SQLite database for trips and incident reports' },
    ],
    learnings:
      'Structuring geospatial incident data in lightweight SQLite tables while keeping Leaflet map state responsive taught practical lessons in client-server map synchronization.',
    githubUrl: 'https://github.com/arvind-skg/saferoute',
  },
];

export const SOW_CARE_CASE_STUDY = {
  id: 'sow-care',
  title: 'SOW CARE Charitable Trust',
  subtitle: 'Official Website Redesign & Development',
  role: 'Lead Developer',
  period: 'June – July 2026',
  liveUrl: 'https://sowcare.in/',
  tech: ['WordPress', 'Elementor', 'Responsive Design', 'Information Architecture', 'UI/UX'],
  pages: ['Home', 'About', 'Programs', 'Gallery', 'Volunteer', 'Donate', 'Contact'],
  summary:
    'Led the end-to-end redesign and development of the official website for SOW CARE Charitable Trust, transforming an outdated layout into a clear, trustworthy, and mobile-responsive digital presence.',
  contributions: [
    'Redesigned site-wide page structure and intuitive navigation hierarchy',
    'Built responsive layouts for Home, About, Programs, Gallery, Volunteer, Donate, and Contact pages',
    'Standardized call-to-action buttons, typography, and content presentation',
    'Improved visual clarity for charitable programs, volunteer onboarding, and donation flows',
  ],
  comparisons: [
    {
      label: 'Homepage & Hero',
      before: '/images/SOW CARE old 1.png',
      after: '/images/SOW CARE redesigned 1.png',
    },
    {
      label: 'Programs & Content',
      before: '/images/SOW CARE old 2.png',
      after: '/images/SOW CARE redesigned 2.png',
    },
    {
      label: 'Layout & Visual Hierarchy',
      before: '/images/SOW CARE old 3.png',
      after: '/images/SOW CARE redesigned 3.png',
    },
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'DevOps Associate Intern',
    organization: 'Fluxer Solutions Pvt. Ltd.',
    period: 'Oct 2026 – Present',
    type: 'Internship (Currently Underway)',
    highlights: [
      'Three-month project-based internship focused on DevOps and project-based technical development.',
    ],
    tags: ['DevOps', 'Project-Based Engineering'],
  },
  {
    role: 'Lead Developer',
    organization: 'SOW CARE Charitable Trust',
    period: 'June – July 2026',
    type: 'Web Redesign & Delivery',
    highlights: [
      'Led redesign and development of the organization’s official website (sowcare.in) using WordPress and Elementor.',
      'Structured navigation, responsive layouts, interactive CTAs, and content across Home, About, Programs, Gallery, Volunteer, Donate, and Contact pages.',
    ],
    tags: ['WordPress', 'Elementor', 'Responsive UI'],
  },
  {
    role: 'Graphic Design Intern',
    organization: 'Inno-Tech',
    period: 'July – September 2025',
    type: 'Internship',
    highlights: [
      'Designed digital graphics and visual assets in Figma and Canva with a focus on visual consistency and engagement.',
    ],
    tags: ['Figma', 'Canva', 'Visual Design'],
  },
  {
    role: 'Front-End Development Intern',
    organization: 'Cognifyz Technologies',
    period: 'July – August 2025',
    type: 'Internship',
    highlights: [
      'Developed responsive web interface components and user-friendly layouts using HTML, CSS, and JavaScript.',
    ],
    tags: ['HTML', 'CSS', 'JavaScript'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Languages',
    items: ['Python', 'C', 'C++', 'JavaScript', 'TypeScript'],
  },
  {
    title: 'Frontend',
    items: ['React', 'HTML', 'CSS', 'Tailwind CSS'],
  },
  {
    title: 'Backend & Databases',
    items: ['Django', 'DRF', 'Flask', 'Node.js', 'Express', 'PostgreSQL', 'SQLite', 'MySQL'],
  },
  {
    title: 'AI & Machine Learning',
    items: ['scikit-learn', 'Random Forest', 'TF-IDF'],
  },
  {
    title: 'Tools & Design',
    items: ['Git', 'GitHub', 'VS Code', 'Figma', 'Canva', 'Photoshop'],
  },
  {
    title: 'Other Technologies',
    items: ['REST APIs', 'Leaflet', 'OpenStreetMap', 'Three.js', 'WordPress', 'Elementor'],
  },
];

export const LEADERSHIP_AND_ACHIEVEMENTS: AchievementItem[] = [
  {
    title: 'Special Mention — AUREX’26 CICT Classical Tamil Hackathon',
    context: 'Track 06: Open Innovation · Team Alpha Deck',
    year: '2026',
    detail:
      'Awarded Special Mention and a ₹5,000 team cash prize for GeoThamizh, an AI-powered Tamil cultural heritage mapping platform.',
  },
  {
    title: 'Vice President, CHAT Club',
    context: 'SRMIST Ramapuram',
    year: '2026 – Present',
    detail:
      'Serving as Vice President after previously holding the Administrative Vice Head role (2025 – 2026), coordinating student technical initiatives and club operations.',
  },
  {
    title: 'Smart India Hackathon — Internal Round Participant',
    context: 'SRM Institute of Science and Technology',
    year: '2025',
    detail:
      'Participated in the internal SRMIST Smart India Hackathon selection round, collaborating on problem-solving and rapid prototyping.',
  },
  {
    title: 'Volunteer — TECH HACKS Hackathon',
    context: 'SRMIST TEXUS 2025',
    year: '2025',
    detail:
      'Supported event operations and participant coordination during TECH HACKS at SRMIST TEXUS 2025.',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.Tech — Information Technology',
    institution: 'SRM Institute of Science and Technology, Ramapuram',
    location: 'Chennai, Tamil Nadu',
    period: '2024 – Present',
    score: 'CGPA: 8.63',
  },
  {
    degree: 'Higher Secondary Education',
    institution: 'Nazareth Matriculation Higher Secondary School, Avadi',
    location: 'Chennai, Tamil Nadu',
    period: '2023 – 2024',
    score: '78.6%',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  { title: 'Full Stack Development', issuer: 'NoviTech' },
  { title: 'Mobile App Design in Figma', issuer: 'Udemy' },
  { title: 'Webflow for Beginners', issuer: 'Udemy' },
  { title: 'Chatbot using Chatfuel', issuer: 'Coursera' },
  { title: 'Microsoft Excel', issuer: 'Coursera' },
];
