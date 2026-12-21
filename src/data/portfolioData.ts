export type DomainId = 'fullstack' | 'ai-forensics' | 'security' | 'devops';

export interface DomainPreset {
  id: DomainId;
  label: string;
  shortLabel: string;
  code: string;
  description: string;
  primaryHex: string;
  secondaryHex: string;
  rgbTuple: string;
}

export const domainPresets: DomainPreset[] = [
  {
    id: 'fullstack',
    label: 'Full-Stack Systems',
    shortLabel: 'Full-Stack',
    code: 'DOM_01',
    description: 'MERN, PostgreSQL, MySQL, REST APIs, Redis/BullMQ & production web apps.',
    primaryHex: '#22D3EE',
    secondaryHex: '#8B5CF6',
    rgbTuple: '34, 211, 238',
  },
  {
    id: 'ai-forensics',
    label: 'AI / ML Forensics',
    shortLabel: 'AI Forensics',
    code: 'DOM_02',
    description: 'PyTorch, DINOv2, U-Net, GANs, OCR/NLP automation & calibrated evaluation.',
    primaryHex: '#A78BFA',
    secondaryHex: '#22D3EE',
    rgbTuple: '139, 92, 246',
  },
  {
    id: 'security',
    label: 'Security & CTFs',
    shortLabel: 'Security',
    code: 'DOM_03',
    description: '1st Prize CTF winner — JWT, CSRF, rate limiting, AES-GCM, ROP & threat modeling.',
    primaryHex: '#F59E0B',
    secondaryHex: '#22D3EE',
    rgbTuple: '245, 158, 11',
  },
  {
    id: 'devops',
    label: 'DevOps & Cloud',
    shortLabel: 'DevOps',
    code: 'DOM_04',
    description: 'NPTEL Cloud Computing — Render, Netlify, NeonDB, Docker, CI/CD & AWS.',
    primaryHex: '#34D399',
    secondaryHex: '#22D3EE',
    rgbTuple: '52, 211, 153',
  },
];

export const identity = {
  name: 'Sindhu Ganapathi Bhat',
  monogram: 'SGB',
  roleLine: 'MCA · VVCE Mysuru (9.18 CGPA) · BCA (9.4 CGPA) · 1st Prize CTF',
  availability: 'Open to SDE, Full-Stack & AI-Security Roles',
  location: 'Mysuru, Karnataka, India',
  headlineTop: 'Engineering real-world systems',
  headlineBottom: 'across Full-Stack, AI Forensics & Security.',
  subhead:
    'MCA student and full-stack developer building, testing, and deploying responsive, database-driven web apps with REST APIs, Redis/BullMQ queues, AI/ML pipelines, and secure authentication.',
  resumePath: '/resume.pdf',
  avatarModelPath: '/models/character.glb', // Optional: place GLB here later
};

/**
 * All direct contact endpoints populated and verified.
 */
export const contact = {
  email: 'sindhubhat0904@gmail.com',
  phone: '+91 94832 54285',
  github: 'https://github.com/sindhu-333',
  linkedin: 'https://www.linkedin.com/in/sindhubhat999',
};

export interface AboutCard {
  label: string;
  value: string;
  code: string;
  detail?: string;
}

export const about: AboutCard[] = [
  {
    code: 'EDU_01',
    label: 'MCA',
    value: 'Vidyavardhaka College of Engineering, Mysuru',
    detail: '9.18 CGPA',
  },
  {
    code: 'EDU_02',
    label: 'BCA',
    value: 'JSS SMI UG and PG Studies, Dharwad',
    detail: '9.4 CGPA',
  },
  {
    code: 'EDU_03',
    label: '12th Standard',
    value: 'YTSS PU College, Yellapura',
    detail: '89%',
  },
  {
    code: 'DIR_04',
    label: 'Focus & Core',
    value: 'Full-Stack MERN, PostgreSQL/MySQL, AI/ML forensics, cybersecurity CTFs & cloud deployment',
    detail: 'Mysuru, IN',
  },
];

export const softSkills: string[] = [
  'Fast Learner',
  'Adaptable',
  'Multitasking',
  'Time Management',
  'Team Collaboration',
  'Problem Solving',
  'Dedicated & Self-Motivated',
];

export interface MindsetPillar {
  index: string;
  title: string;
  description: string;
  domain: DomainId;
}

export const mindsetPillars: MindsetPillar[] = [
  {
    index: '01',
    title: 'Zero-Leakage Thinking',
    description: 'Validate models and systems cleanly — disciplined splits, calibrated outputs, reproducible metrics.',
    domain: 'ai-forensics',
  },
  {
    index: '02',
    title: 'Threat-Model Early',
    description: 'CTF habits carry straight into code: JWT verification, CSRF defense, prepared SQL, and rate limiting.',
    domain: 'security',
  },
  {
    index: '03',
    title: 'End-to-End Architecture',
    description: 'Own the full vertical slice — normalized schemas, REST APIs, Redis/BullMQ queues, and crisp UIs.',
    domain: 'fullstack',
  },
  {
    index: '04',
    title: 'Ship With Automation',
    description: 'Real deployments across Netlify, Render & NeonDB, backed by containers and CI/CD discipline.',
    domain: 'devops',
  },
];

export interface StackCategory {
  id: string;
  group: string;
  code: string;
  domain: DomainId;
  items: string[];
}

export const stack: StackCategory[] = [
  {
    id: 'languages',
    group: 'Languages & CS Core',
    code: 'STK_01',
    domain: 'fullstack',
    items: ['Java', 'C', 'C++', 'Python', 'JavaScript/TypeScript', 'SQL', 'DSA', 'Algorithms'],
  },
  {
    id: 'web',
    group: 'Web, Backend & Databases',
    code: 'STK_02',
    domain: 'fullstack',
    items: [
      'HTML5',
      'CSS3',
      'Bootstrap',
      'AJAX',
      'React.js',
      'Vite',
      'Node.js',
      'Express',
      'PHP',
      'REST APIs',
      'MySQL',
      'PostgreSQL',
      'MongoDB',
      'NeonDB',
      'Redis',
      'BullMQ',
      'Supabase',
    ],
  },
  {
    id: 'ai',
    group: 'AI & Computer Vision',
    code: 'STK_03',
    domain: 'ai-forensics',
    items: ['PyTorch', 'DINOv2', 'U-Net', 'GANs', 'OCR Extraction', 'NLP Auto-Tagging'],
  },
  {
    id: 'security',
    group: 'Security & Systems',
    code: 'STK_04',
    domain: 'security',
    items: ['JWT', 'CSRF Protection', 'Rate Limiting', 'AES-GCM', 'ROP', 'GDB', 'Kali Linux', 'Computer Networks', 'OS', 'DBMS', 'Software Testing'],
  },
  {
    id: 'devops',
    group: 'Tools, Cloud & DevOps',
    code: 'STK_05',
    domain: 'devops',
    items: ['Git', 'GitHub', 'VS Code', 'Netlify', 'Render', 'Docker', 'Jenkins', 'GitLab CI/CD', 'Packer', 'AWS EC2/S3', 'phpMyAdmin', 'XAMPP/WAMP', 'Postman'],
  },
];

export type ProjectCategory = 'AI & Forensics' | 'Security & Networks' | 'Full-Stack & Systems';
export type ProjectStatus = 'LIVE & IN USE' | 'RESEARCH' | 'ACTIVE BUILD' | 'BENCHMARKED' | 'PRODUCTION';

export interface PipelineNode {
  label: string;
  sublabel: string;
}

export interface ProjectScreenshot {
  src: string;
  caption: string;
}

export interface Project {
  id: string;
  index: string;
  title: string;
  category: ProjectCategory;
  domain: DomainId;
  status: ProjectStatus;
  featured?: boolean;
  problem: string;
  architecture: string;
  metrics: string;
  stack: string[];
  highlights: string[];
  pipeline: PipelineNode[];
  screenshots?: ProjectScreenshot[];
  screenshot?: string;
  repoUrl?: string;
  liveUrl?: string;
}

export const projectCategories: ('All' | ProjectCategory)[] = [
  'All',
  'AI & Forensics',
  'Security & Networks',
];

export const projects: Project[] = [
  {
    id: 'saree-collections',
    index: 'PRJ_01',
    title: 'Samruddhi Saree Collections',
    category: 'Full-Stack & Systems',
    domain: 'fullstack',
    status: 'LIVE & IN USE',
    featured: true,
    problem:
      'Production full-stack storefront built and deployed for real shop customers to browse collections, book orders, submit payment proofs, and request returns/exchanges.',
    architecture:
      'React + Vite frontend backed by Node.js, Express, and PostgreSQL with JWT auth flows, Multer file uploads, Nodemailer email workflows, CORS origin validation, and auth rate limiting.',
    metrics: 'Live & actively used by real customers',
    stack: ['React', 'Vite', 'Node.js', 'Express', 'PostgreSQL', 'JWT', 'Multer', 'Nodemailer'],
    highlights: [
      'Deployed end-to-end application actively serving real customers for browsing and booking.',
      'Implemented JWT authentication covering signup, login, email verification, and password reset.',
      'Built persistent cart, booking flow with payment-proof upload, returns/exchanges with file uploads, and a full admin panel.',
      'Hardened the API with Multer upload handling, strict CORS origin validation, and rate limiting on auth routes.',
    ],
    pipeline: [
      { label: 'React + Vite', sublabel: 'Customer UI' },
      { label: 'Express API', sublabel: 'CORS & Rate Limit' },
      { label: 'JWT + Multer', sublabel: 'Auth & Uploads' },
      { label: 'PostgreSQL', sublabel: 'Orders & Catalog' },
      { label: 'Admin Panel', sublabel: 'Bookings & Returns' },
    ],
    screenshots: [
      { src: '/images/projects/saree-1.jpg', caption: 'Boutique hero showcase — Festive 2026 edit' },
      { src: '/images/projects/saree-2.jpg', caption: 'Product detail view — Silk Saree, Add to Cart & Book Now' },
      { src: '/images/projects/saree-3.jpg', caption: 'Browse Saree Categories interactive carousel' },
      { src: '/images/projects/saree-4.jpg', caption: 'Full catalog grid with wishlist & NEW badges' },
      { src: '/images/projects/saree-5.jpg', caption: 'Persistent shopping cart drawer & booking checkout' },
    ],
    liveUrl: 'https://sumruddhi-saree-collections.vercel.app',
  },
  {
    id: 'plexus-drive',
    index: 'PRJ_02',
    title: 'Plexus Drive — Personal Cloud Storage Platform',
    category: 'Full-Stack & Systems',
    domain: 'devops',
    status: 'PRODUCTION',
    featured: true,
    problem:
      'Enterprise-grade personal cloud storage platform combining secure file-sharing, AI-powered document intelligence, and scalable background processing.',
    architecture:
      'React, Node.js, Express, PostgreSQL (NeonDB), Redis caching, BullMQ background jobs, and Dropbox API — deployed across Render, Netlify, and NeonDB with CSRF & rate limiting.',
    metrics: 'Deployed live on Render, Netlify & NeonDB',
    stack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Redis', 'BullMQ', 'Dropbox API', 'NeonDB'],
    highlights: [
      'Full security suite: JWT auth, email verification, password reset, rate limiting, CSRF protection, and access-controlled file sharing.',
      'AI-powered features: OCR text extraction, NLP-driven auto-tagging, natural-language file search, and duplicate content detection.',
      'Scalable architecture using Redis caching, BullMQ background job queues, and relational PostgreSQL modeling.',
    ],
    pipeline: [
      { label: 'React Client', sublabel: 'Netlify' },
      { label: 'Express API', sublabel: 'JWT / CSRF / Rate Limit' },
      { label: 'Redis + BullMQ', sublabel: 'Cache & Jobs' },
      { label: 'OCR / NLP AI', sublabel: 'Tagging & Search' },
      { label: 'NeonDB + Dropbox', sublabel: 'Storage' },
    ],
    screenshots: [
      { src: '/images/projects/plexus-1.jpg', caption: 'Dashboard overview — files, storage used, AI queue & duplicates' },
      { src: '/images/projects/plexus-2.jpg', caption: 'My Files workspace with folders, upload & starred items' },
      { src: '/images/projects/plexus-3.jpg', caption: 'In-app PDF document viewer with quick summarize action' },
      { src: '/images/projects/plexus-4.jpg', caption: 'Duplicate File Manager modal for storage cleanup' },
      { src: '/images/projects/plexus-5.jpg', caption: 'Storage Analytics, File Types donut chart & activity log' },
      { src: '/images/projects/plexus-6.jpg', caption: 'Integrated AI Assistant drawer for file search & insights' },
    ],
    liveUrl: 'https://plexus-drive.netlify.app/',
  },
  {
    id: 'student-performance-system',
    index: 'PRJ_03',
    title: 'Student Performance Analysis System',
    category: 'Full-Stack & Systems',
    domain: 'fullstack',
    status: 'PRODUCTION',
    featured: true,
    problem:
      'Client full-stack web application enabling admins, staff, and students to manage and visualize academic performance through role-based dashboards.',
    architecture:
      'PHP + normalized MySQL schema (students, staff, subjects, marks, results) with PK/FK integrity, AJAX async updates, Chart.js analytics, password hashing, and prepared SQL statements.',
    metrics: 'Client delivery · 3 RBAC roles (Admin, Staff, Student)',
    stack: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript', 'Bootstrap', 'AJAX', 'Chart.js', 'phpMyAdmin'],
    highlights: [
      'Normalized MySQL relational schema enforcing primary/foreign key integrity across 5 core tables.',
      'Automated marks entry, grade calculation, percentage/status reporting, and asynchronous AJAX updates.',
      'Implemented a “Focus Required” feature flagging underperforming students with dynamic bar, pie, and histogram charts via Chart.js.',
      'Applied password hashing, prepared SQL statements, and role-based access control.',
    ],
    pipeline: [
      { label: 'RBAC Dashboards', sublabel: 'AJAX + Bootstrap' },
      { label: 'PHP Controller', sublabel: 'Hash & Prepared SQL' },
      { label: 'MySQL Schema', sublabel: '5 Normalized Tables' },
      { label: 'Focus Required', sublabel: 'Risk Flagging' },
      { label: 'Chart.js', sublabel: 'Bar / Pie / Hist' },
    ],
  },
  {
    id: 'media-forensics',
    index: 'PRJ_04',
    title: 'Multi-Domain Image and Video Forensics',
    category: 'AI & Forensics',
    domain: 'ai-forensics',
    status: 'RESEARCH',
    problem:
      'Tell real, synthetic and metadata-stripped media apart (MCA final project).',
    architecture:
      'C2PA provenance check, feature extraction, temperature-scaled MLP calibration.',
    metrics: '393-dimensional features, zero-leakage evaluation',
    stack: ['Python', 'PyTorch', 'C2PA'],
    highlights: [
      'Combined cryptographic provenance verification with statistical feature signals.',
      'Structured around 393-dimensional features with strict zero-leakage evaluation.',
      'Temperature-scaled MLP calibration for reliable confidence estimates.',
    ],
    pipeline: [
      { label: 'Media Input', sublabel: 'Image / Video' },
      { label: 'C2PA Check', sublabel: 'Provenance' },
      { label: '393-D Extract', sublabel: 'Multi-domain' },
      { label: 'Scaled MLP', sublabel: 'Temp calibration' },
      { label: 'Verdict', sublabel: 'Real / Synthetic' },
    ],
  },
  {
    id: 'ech-c2-detection',
    index: 'PRJ_05',
    title: 'ECH-Aware Malware C2 Detection',
    category: 'Security & Networks',
    domain: 'security',
    status: 'RESEARCH',
    problem:
      'Detect command-and-control traffic hidden by encryption (MCA research).',
    architecture:
      'Cross-layer behavioural analysis with a network visualisation.',
    metrics: 'Ongoing MCA research',
    stack: ['Networking', 'Security', 'Python'],
    highlights: [
      'Targets encrypted command-and-control patterns masked under Encrypted Client Hello.',
      'Applies cross-layer behavioural analysis rather than relying solely on plaintext inspection.',
      'Pairs detection logic with an interactive network visualisation workflow.',
    ],
    pipeline: [
      { label: 'Encrypted Flow', sublabel: 'ECH Traffic' },
      { label: 'Cross-Layer', sublabel: 'Telemetry' },
      { label: 'Behavioural', sublabel: 'Pattern Model' },
      { label: 'C2 Graph', sublabel: 'Visualisation' },
    ],
  },
  {
    id: 'ai-log-investigator',
    index: 'PRJ_06',
    title: 'AI Log Incident Investigator',
    category: 'AI & Forensics',
    domain: 'devops',
    status: 'ACTIVE BUILD',
    problem: 'Investigate incidents from logs with structured agent tooling.',
    architecture:
      'Rate-limited ingestion, MCP server (search_logs, get_error_spikes), agent, RAG, evals, CI/CD.',
    metrics: 'Active build in progress',
    stack: ['MCP', 'RAG', 'CI/CD'],
    highlights: [
      'Exposes structured investigation tools (`search_logs`, `get_error_spikes`) over MCP.',
      'Combines rate-limited log ingestion with retrieval-augmented reasoning.',
      'Built alongside an evaluation harness and automated CI/CD pipeline.',
    ],
    pipeline: [
      { label: 'Log Ingest', sublabel: 'Rate-limited' },
      { label: 'MCP Server', sublabel: 'search_logs / spikes' },
      { label: 'Agent + RAG', sublabel: 'Investigation' },
      { label: 'Evals', sublabel: 'Quality Gate' },
      { label: 'CI/CD', sublabel: 'Automated' },
    ],
  },
  {
    id: 'flowers102-colorization',
    index: 'PRJ_07',
    title: 'Image Colorization, Flowers102',
    category: 'AI & Forensics',
    domain: 'ai-forensics',
    status: 'BENCHMARKED',
    problem: 'Colorize black-and-white photos.',
    architecture:
      'Baseline U-Net compared with a Pix2Pix conditional GAN.',
    metrics: 'U-Net 17.88 dB / 0.7436 SSIM; Pix2Pix 18.51 dB / 0.7380 SSIM',
    stack: ['PyTorch'],
    highlights: [
      'Side-by-side benchmark evaluating structural fidelity (SSIM) vs peak SNR.',
      'Pix2Pix cGAN gained PSNR (18.51 dB vs 17.88 dB) while U-Net edged SSIM (0.7436 vs 0.7380).',
    ],
    pipeline: [
      { label: 'Grayscale', sublabel: 'Flowers102' },
      { label: 'U-Net', sublabel: '17.88 dB / 0.7436' },
      { label: 'Pix2Pix cGAN', sublabel: '18.51 dB / 0.7380' },
      { label: 'Eval', sublabel: 'PSNR & SSIM' },
    ],
  },
  {
    id: 'offroad-segmentation',
    index: 'PRJ_08',
    title: 'Offroad Terrain Segmentation',
    category: 'AI & Forensics',
    domain: 'ai-forensics',
    status: 'BENCHMARKED',
    problem: 'Segment 11 terrain classes.',
    architecture: 'Frozen DINOv2 backbone with a ConvNeXt head.',
    metrics: 'mIoU about 0.188 to 0.21+',
    stack: ['PyTorch', 'DINOv2'],
    highlights: [
      'Leverages self-supervised visual features from a frozen DINOv2 backbone.',
      'Lightweight ConvNeXt segmentation head tuned across 11 offroad classes.',
    ],
    pipeline: [
      { label: 'RGB Frame', sublabel: 'Offroad Scene' },
      { label: 'DINOv2', sublabel: 'Frozen Backbone' },
      { label: 'ConvNeXt Head', sublabel: '11 Classes' },
      { label: 'Mask Eval', sublabel: '0.188 → 0.21+ mIoU' },
    ],
  },
  {
    id: 'fashion-mnist-gan-cnn',
    index: 'PRJ_09',
    title: 'Fashion-MNIST GAN vs CNN',
    category: 'AI & Forensics',
    domain: 'ai-forensics',
    status: 'BENCHMARKED',
    problem: 'Compare two classifiers.',
    architecture: 'Simple CNN against a GAN discriminator.',
    metrics: 'CNN 90.32%; GAN discriminator 80.05%',
    stack: ['PyTorch', 'Deep Learning'],
    highlights: [
      'Controlled comparison highlighting supervised representation vs adversarial discriminator features.',
      'Simple CNN achieved 90.32% accuracy compared with 80.05% from the GAN discriminator.',
    ],
    pipeline: [
      { label: 'Fashion-MNIST', sublabel: 'Dataset' },
      { label: 'Simple CNN', sublabel: '90.32% Acc' },
      { label: 'GAN Disc.', sublabel: '80.05% Acc' },
      { label: 'Comparison', sublabel: 'Analysis' },
    ],
  },
];

export type AchievementType = 'AWARD' | 'ASSESSMENT' | 'CTF' | 'HACKATHON' | 'COMPETITION';

export interface TimelineEntry {
  id: string;
  date: string;
  title: string;
  description: string;
  type: AchievementType;
  code: string;
  story: string[];
  tags: string[];
  photos: { src: string; caption: string }[];
}

export const timeline: TimelineEntry[] = [
  {
    id: 'futurex-ctf-first-prize',
    code: 'LOG_01',
    date: 'VVCE MCA',
    title: '1st Prize — CTF (Capture The Flag) Challenge',
    description: 'Winner — FutureX Club, MCA Dept., VVCE Mysuru.',
    type: 'AWARD',
    tags: ['1st Prize', 'CTF', 'Cybersecurity', 'FutureX Club'],
    story: [
      'Secured 1st place in the Capture The Flag (CTF) Challenge hosted by FutureX Club, MCA Department, VVCE Mysuru.',
      'Full event story and photos can be added here whenever you share them.',
    ],
    photos: [
      { src: '/images/achievements/futurex-ctf-1.jpg', caption: 'Event moment / prize photo slot' },
      { src: '/images/achievements/futurex-ctf-2.jpg', caption: 'Team / scoreboard photo slot' },
    ],
  },
  {
    id: 'solarisgrid-ctf',
    code: 'LOG_02',
    date: 'Nov 2026',
    title: 'Rankbook / SolarisGrid CTF',
    description: 'Cryptography, JWT forgery, XOR keystream and API race conditions.',
    type: 'CTF',
    tags: ['Cryptography', 'JWT Forgery', 'XOR', 'Race Conditions'],
    story: [
      'Tackled challenges spanning cryptography, JWT forgery, XOR keystream recovery, and API race conditions.',
      'Add your writeup highlights and event photos here when ready.',
    ],
    photos: [
      { src: '/images/achievements/solarisgrid-1.jpg', caption: 'Challenge / scoreboard photo slot' },
      { src: '/images/achievements/solarisgrid-2.jpg', caption: 'Writeup snapshot slot' },
    ],
  },
  {
    id: 'tcs-hackquest',
    code: 'LOG_03',
    date: 'Season 11',
    title: 'TCS HackQuest',
    description: 'Registered participant.',
    type: 'CTF',
    tags: ['TCS HackQuest', 'Season 11', 'Security'],
    story: [
      'Registered participant for TCS HackQuest Season 11.',
      'Add challenge notes or proof screenshots later.',
    ],
    photos: [
      { src: '/images/achievements/tcs-hackquest-1.jpg', caption: 'Registration / event photo slot' },
    ],
  },
  {
    id: 'ekaiva-ctf',
    code: 'LOG_04',
    date: 'May 2026',
    title: 'EKAIVA CTF, VVCE',
    description: 'AES-GCM nonce reuse, memory forensics, steganography, ROP.',
    type: 'CTF',
    tags: ['AES-GCM', 'Memory Forensics', 'Steganography', 'ROP'],
    story: [
      'Competed across AES-GCM nonce reuse, memory forensics, steganography, and Return-Oriented Programming (ROP) challenges.',
      'Add photos and short notes about your favorite solves when ready.',
    ],
    photos: [
      { src: '/images/achievements/ekaiva-1.jpg', caption: 'Event photo slot' },
      { src: '/images/achievements/ekaiva-2.jpg', caption: 'Solve / certificate snapshot slot' },
    ],
  },
  {
    id: 'aiot-tinyml-hackathon',
    code: 'LOG_05',
    date: 'Apr 2026',
    title: 'AIoT and Robotics TinyML Hackathon',
    description: 'Industrial sound classification (Edge Impulse, Arduino Nano 33 BLE Sense) and HTTP cookie security.',
    type: 'HACKATHON',
    tags: ['TinyML', 'Edge Impulse', 'Arduino', 'HTTP Security'],
    story: [
      'Worked on industrial sound classification using Edge Impulse and Arduino Nano 33 BLE Sense alongside HTTP cookie security.',
      'Share your hardware photos and project summary to showcase here.',
    ],
    photos: [
      { src: '/images/achievements/aiot-tinyml-1.jpg', caption: 'Hardware / demo photo slot' },
      { src: '/images/achievements/aiot-tinyml-2.jpg', caption: 'Team / presentation slot' },
    ],
  },
  {
    id: 'installation-3-dsatm',
    code: 'LOG_06',
    date: 'DSATM, BLR',
    title: 'Installation 3.0 — 6-Hour Hackathon',
    description: 'Participant — Dayananda Sagar Academy of Technology and Management, Bangalore.',
    type: 'HACKATHON',
    tags: ['6-Hour Sprint', 'DSATM', 'Bangalore'],
    story: [
      'Participated in Installation 3.0, a 6-hour hackathon held at DSATM, Bangalore.',
      'Send your team photos and what you built to fill in this story.',
    ],
    photos: [
      { src: '/images/achievements/dsatm-1.jpg', caption: 'Hackathon photo slot' },
      { src: '/images/achievements/dsatm-2.jpg', caption: 'Build / stage photo slot' },
    ],
  },
  {
    id: 'vvce-8hr-hackathon',
    code: 'LOG_07',
    date: 'VVCE Mysuru',
    title: '8-Hour Hackathon',
    description: 'Participant — Vidyavardhaka College of Engineering, Mysuru.',
    type: 'HACKATHON',
    tags: ['8-Hour Hackathon', 'VVCE', 'Mysuru'],
    story: [
      'Participated in the 8-hour hackathon at Vidyavardhaka College of Engineering, Mysuru.',
      'Send your photos and a few lines about the build to populate this panel.',
    ],
    photos: [
      { src: '/images/achievements/vvce-hack-1.jpg', caption: 'Hackathon photo slot' },
    ],
  },
  {
    id: 'ssit-coding-comp',
    code: 'LOG_08',
    date: 'SSIT Tumkur',
    title: 'Coding Competition',
    description: 'Participant — Sri Siddhartha Institute of Technology, Tumkur.',
    type: 'COMPETITION',
    tags: ['Coding Competition', 'SSIT', 'Tumkur'],
    story: [
      'Participated in the Coding Competition at SSIT, Tumkur.',
      'Send your event photos and notes whenever ready.',
    ],
    photos: [
      { src: '/images/achievements/ssit-1.jpg', caption: 'Competition photo slot' },
    ],
  },
];

export const categories = [
  'All',
  'Cybersecurity',
  'Cloud & DevOps',
  'AI/ML',
  'Web & Dev',
  'Academic',
] as const;
export type CertificateCategory = (typeof categories)[number];

export interface CertificateSlot {
  id: string;
  file: string;
  category: Exclude<CertificateCategory, 'All'>;
  code: string;
  label: string;
  issuer: string;
  date?: string;
  badge?: string;
  score?: string;
  credentialId?: string;
  verifyUrl?: string;
  details?: string;
  accentHex: string;
  verified: boolean;
}

export const certificates: CertificateSlot[] = [
  {
    id: 'cert-cyber-google',
    file: 'google-cybersecurity.png',
    category: 'Cybersecurity',
    code: 'CERT_01',
    label: 'Foundations of Cybersecurity',
    issuer: 'Google · Coursera',
    date: 'Dec 4, 2026',
    badge: 'COURSE CERTIFICATE',
    verifyUrl: 'https://coursera.org/verify/SLZDHQKBC680',
    credentialId: 'SLZDHQKBC680',
    details: 'Core cybersecurity principles, threat landscapes, ethics, and security analyst foundations.',
    accentHex: '#F59E0B',
    verified: true,
  },
  {
    id: 'cert-testing-umn',
    file: 'umn-software-testing.png',
    category: 'Cloud & DevOps',
    code: 'CERT_02',
    label: 'Software Testing and Automation',
    issuer: 'University of Minnesota · Coursera',
    date: 'Nov 30, 2026',
    badge: '4-COURSE SPECIALIZATION',
    verifyUrl: 'https://coursera.org/verify/specialization/4VBKZ88ME6JB',
    credentialId: '4VBKZ88ME6JB',
    details: 'Introduction to Software Testing, Black-box & White-box Testing, Automated Analysis, and Web/Mobile Testing with Selenium.',
    accentHex: '#34D399',
    verified: true,
  },
  {
    id: 'cert-devops-ibm',
    file: 'ibm-devops.png',
    category: 'Cloud & DevOps',
    code: 'CERT_03',
    label: 'Introduction to DevOps',
    issuer: 'IBM · Coursera',
    date: 'Nov 27, 2026',
    badge: 'COURSE CERTIFICATE',
    verifyUrl: 'https://coursera.org/verify/YFMOFPNKL59A',
    credentialId: 'YFMOFPNKL59A',
    details: 'DevOps culture, CI/CD workflows, agile engineering practices, and continuous delivery.',
    accentHex: '#34D399',
    verified: true,
  },
  {
    id: 'cert-cloud-nptel',
    file: 'nptel-cloud-computing.png',
    category: 'Cloud & DevOps',
    code: 'CERT_04',
    label: 'Cloud Computing',
    issuer: 'NPTEL · IIT Kharagpur',
    date: 'Jan–Apr 2026',
    badge: 'ELITE · 12 WEEKS',
    score: '62% · Assignments 25/25',
    credentialId: 'NPTEL26CS55S1061500675',
    details: 'Proctored exam: 36.71/75 · Online assignments: 25/25 · Recommended credits: 4 (33,345 certified).',
    accentHex: '#22D3EE',
    verified: true,
  },
  {
    id: 'cert-research-nptel',
    file: 'nptel-research-methodology.png',
    category: 'Academic',
    code: 'CERT_05',
    label: 'Research Methodology',
    issuer: 'NPTEL · IIT Madras',
    date: 'Jul–Oct 2026',
    badge: 'ELITE SILVER · 12 WEEKS',
    score: '75% · Top Cohort',
    credentialId: 'NPTEL26GE79S460600844',
    details: 'Proctored exam: 51.75/75 · Online assignments: 23.03/25 · Recommended credits: 4 (15,311 registered).',
    accentHex: '#A78BFA',
    verified: true,
  },
  {
    id: 'cert-wireshark',
    file: 'coursera-wireshark.png',
    category: 'Cybersecurity',
    code: 'CERT_06',
    label: 'Wireshark for Beginners: TCP/IP Protocol Fundamentals',
    issuer: 'Coursera Project Network',
    date: 'Jun 1, 2026',
    badge: 'PROJECT CERTIFICATE',
    verifyUrl: 'https://coursera.org/verify/654EDZJWSD0T',
    credentialId: '654EDZJWSD0T',
    details: 'Hands-on packet capture, traffic inspection, and TCP/IP protocol analysis.',
    accentHex: '#F59E0B',
    verified: true,
  },
  {
    id: 'cert-ai-outskill',
    file: 'outskill-ai-orchestrator.png',
    category: 'AI/ML',
    code: 'CERT_07',
    label: 'AI Orchestrator Workshop',
    issuer: 'Outskill',
    badge: 'WORKSHOP CERTIFICATE',
    details: 'Certificate of Completion — AI orchestration workflows and practical tooling.',
    accentHex: '#A78BFA',
    verified: true,
  },
  {
    id: 'cert-web-ibm',
    file: 'ibm-html-css-js.png',
    category: 'Web & Dev',
    code: 'CERT_08',
    label: 'Introduction to HTML, CSS, & JavaScript',
    issuer: 'IBM · Coursera',
    date: 'Jan 25, 2026',
    badge: 'COURSE CERTIFICATE',
    verifyUrl: 'https://coursera.org/verify/DI44HPOGY283',
    credentialId: 'DI44HPOGY283',
    details: 'Core frontend web engineering foundations authorized by IBM.',
    accentHex: '#22D3EE',
    verified: true,
  },
  {
    id: 'cert-matlab-vanderbilt',
    file: 'vanderbilt-matlab.png',
    category: 'Academic',
    code: 'CERT_09',
    label: 'Introduction to Programming with MATLAB',
    issuer: 'Vanderbilt University · Coursera',
    date: 'Jan 29, 2026',
    badge: 'COURSE CERTIFICATE',
    verifyUrl: 'https://coursera.org/verify/TEJ55FNUSHIB',
    credentialId: 'TEJ55FNUSHIB',
    details: 'Foundational programming, numerical computation, and algorithmic problem solving.',
    accentHex: '#38BDF8',
    verified: true,
  },
  {
    id: 'cert-ipr-nptel',
    file: 'nptel-economics-ipr.png',
    category: 'Academic',
    code: 'CERT_10',
    label: 'Economics of IPR',
    issuer: 'NPTEL · IIT Madras',
    date: 'Jul–Aug 2026',
    badge: 'ELITE · 4 WEEKS',
    score: '60% Consolidated',
    credentialId: 'NPTEL26HS135S163100435',
    details: 'Proctored exam: 36.75/75 · Online assignments: 22.75/25 · Recommended credits: 2.',
    accentHex: '#A78BFA',
    verified: true,
  },
  {
    id: 'cert-lund-cities',
    file: 'lund-sustainable-cities.png',
    category: 'Academic',
    code: 'CERT_11',
    label: 'Greening the Economy: Sustainable Cities',
    issuer: 'Lund University · Coursera',
    date: 'Feb 8, 2026',
    badge: 'COURSE CERTIFICATE',
    verifyUrl: 'https://coursera.org/verify/1VF0STKLQR98',
    credentialId: '1VF0STKLQR98',
    details: 'Sustainable urban systems and interdisciplinary problem solving.',
    accentHex: '#34D399',
    verified: true,
  },
  {
    id: 'cert-uc-chile',
    file: 'uc-chile-workplace-english.png',
    category: 'Academic',
    code: 'CERT_12',
    label: 'English for Common Interactions in the Workplace',
    issuer: 'UC Chile · Coursera',
    date: 'Jun 6, 2026',
    badge: 'COURSE CERTIFICATE',
    verifyUrl: 'https://coursera.org/verify/67H4LVW36IYC',
    credentialId: '67H4LVW36IYC',
    details: 'Basic Level — professional communication and workplace collaboration.',
    accentHex: '#38BDF8',
    verified: true,
  },
];

export const photos = ['/images/profile-portrait.jpg'];

export const projectScreenshots: string[] = [];
