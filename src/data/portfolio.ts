export type ProjectCategory = 'all' | 'ai-edtech' | 'commerce-logistics' | 'operations';

export interface ProjectModule {
  name: string;
  description: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  year: string;
  role: string;
  featured?: boolean;
  summary: string;
  challenge: string;
  solution: string;
  architectureSummary: string;
  image?: string;
  schematicType?: 'curriculum' | 'infrastructure';
  stack: string[];
  modules: ProjectModule[];
  metrics: ProjectMetric[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  type: 'education-work' | 'systems';
  location: string;
  summary: string;
  highlights: string[];
}

export interface SkillDomain {
  index: string;
  title: string;
  summary: string;
  capabilities: string[];
}

export const HERO_IMAGE = '/assets/aistudio/port_08728aff.jpg';

export const PROFILE = {
  name: 'Tibebu Teshome',
  headline: 'Engineering intelligent software systems and mentoring the next generation of IT builders.',
  kicker: 'IT Educator & Systems Developer · Addis Ababa, Ethiopia',
  lead: 'University of Gondar Information Technology graduate combining hands-on enterprise system administration at Sure Construction PLC with 4+ years teaching Web Design, ICT, and Computer Science across leading Ethiopian schools.',
  email: 'tibebe2921@gmail.com',
  phone: '0949497301',
  telegram: '@Tibebe212',
  telegramUrl: 'https://t.me/Tibebe212',
  location: 'Addis Ababa, Ethiopia',
  degree: 'B.Sc. in Information Technology',
  university: 'University of Gondar — Department of IT',
};

export const HERO_METRICS = [
  { value: '4+ Years', label: 'Web Design & Dev Instruction' },
  { value: '4 Institutions', label: 'Schools & Enterprise Roles' },
  { value: '6+ Systems', label: 'Full-Stack & AI Applications' },
  { value: 'B.Sc. IT', label: 'University of Gondar' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ai-sims',
    title: 'AI-Integrated Full Student Information Management System',
    category: 'ai-edtech',
    categoryLabel: 'AI & EdTech Platform',
    year: '2025',
    role: 'Lead Full-Stack Architect',
    featured: true,
    image: '/src/assets/images/project_sims_ai_1796207165981.jpg',
    summary:
      'End-to-end academic administration platform unifying admissions, attendance, automated grading, transcript generation, and AI-driven early student risk detection.',
    challenge:
      'Schools relying on fragmented spreadsheets struggle to spot declining attendance or grade drops early, while registrars spend weeks manually compiling term report cards.',
    solution:
      'Built a centralized role-based Student Information Management System enhanced with an AI academic assistant that flags at-risk learners from attendance and assessment trends and drafts personalized intervention summaries for teachers.',
    architectureSummary:
      'Modular REST architecture separating student records, assessment engines, role-based access control (Admin, Registrar, Teacher, Parent), and an asynchronous AI analytics worker generating term insights.',
    stack: ['React', 'Node.js', 'Bootstrap', 'HTML', 'JSON', 'PostgreSQL', 'AI Analytics API'],
    modules: [
      {
        name: 'AI Early-Warning & Academic Insights',
        description: 'Analyzes continuous assessment scores and daily attendance logs to surface at-risk students before mid-term exams.',
      },
      {
        name: 'Automated Gradebook & Transcripts',
        description: 'Configurable grading scales, weighted term calculations, and instant printable official academic transcripts.',
      },
      {
        name: 'Daily Attendance & Parent Alerts',
        description: 'Fast homeroom roll-call workflows with automated absence summaries and guardian communication logs.',
      },
      {
        name: 'Admissions & Cohort Directory',
        description: 'Structured student lifecycle records from enrollment and section placement through graduation.',
      },
    ],
    metrics: [
      { label: 'Report Generation', value: '85% Faster' },
      { label: 'User Roles', value: '5 Portals' },
      { label: 'Record Accuracy', value: '99.8%' },
    ],
  },
  {
    id: 'food-delivery',
    title: 'Food Delivery & Order Management System',
    category: 'commerce-logistics',
    categoryLabel: 'Logistics & Ordering',
    year: '2024',
    role: 'Full-Stack Developer',
    image: '/src/assets/images/project_food_delivery_1796207165863.jpg',
    summary:
      'Real-time multi-restaurant ordering, kitchen preparation queue, and courier dispatch system built for fast local delivery coordination.',
    challenge:
      'Local restaurants taking phone and chat orders frequently lose ticket visibility during peak lunch hours, causing delayed handoffs and inaccurate delivery ETAs.',
    solution:
      'Engineered a synchronized three-view platform connecting customer storefront browsing, restaurant kitchen order boards, and courier dispatch routing with live order state transitions.',
    architectureSummary:
      'Event-driven state machine managing order lifecycle (Placed, Preparing, Ready for Pickup, En Route, Delivered) backed by transactional database updates and instant status polling.',
    stack: ['React', 'Node.js', 'Bootstrap', 'HTML', 'JSON', 'MySQL'],
    modules: [
      {
        name: 'Menu & Modifier Builder',
        description: 'Supports combo meals, spice levels, portion sizes, and instant item availability toggles.',
      },
      {
        name: 'Kitchen Ticket Queue',
        description: 'Prioritized preparation board showing prep timers and order batching for kitchen staff.',
      },
      {
        name: 'Courier Dispatch & Tracking',
        description: 'Assigns riders by proximity, tracks pickup confirmation, and updates customer delivery milestones.',
      },
    ],
    metrics: [
      { label: 'Order Flow', value: '4-Stage Sync' },
      { label: 'Dispatch Latency', value: '< 1.2s' },
      { label: 'Interfaces', value: '3 Views' },
    ],
  },
  {
    id: 'ethio-market',
    title: 'Ethio Market E-Commerce Platform',
    category: 'commerce-logistics',
    categoryLabel: 'Multi-Vendor Commerce',
    year: '2024',
    role: 'Full-Stack Developer',
    image: '/src/assets/images/project_ethio_market_1796207166163.jpg',
    summary:
      'Localized Ethiopian e-commerce marketplace connecting regional merchants and artisan producers with buyers through ETB pricing, inventory tracking, and structured checkout.',
    challenge:
      'Small and medium Ethiopian merchants rely on unstructured social media posts where buyers cannot filter stock, compare variants, or verify order fulfillment.',
    solution:
      'Designed a clean multi-vendor storefront and merchant dashboard featuring categorized product discovery, stock reservation at checkout, and transparent ETB order summaries.',
    architectureSummary:
      'Multi-tenant product catalog and order ledger with isolated vendor inventory controls, search indexing, and modular payment gateway adapter structure.',
    stack: ['React', 'Node.js', 'Bootstrap', 'HTML', 'JSON', 'MySQL'],
    modules: [
      {
        name: 'Vendor Storefront & Inventory',
        description: 'Dedicated seller panels for managing SKUs, pricing in ETB, stock thresholds, and shipment status.',
      },
      {
        name: 'Faceted Catalog Search',
        description: 'Instant filtering across coffee, textiles, electronics, and household categories with price sorting.',
      },
      {
        name: 'Persistent Cart & Order Ledger',
        description: 'Itemized tax and delivery calculations with downloadable order confirmations.',
      },
    ],
    metrics: [
      { label: 'Currency', value: 'ETB Native' },
      { label: 'Catalog Support', value: 'Multi-Vendor' },
      { label: 'Checkout Flow', value: '3 Steps' },
    ],
  },
  {
    id: 'queue-management',
    title: 'Queue Management System',
    category: 'operations',
    categoryLabel: 'Service Operations',
    year: '2023',
    role: 'Systems & UI Developer',
    image: '/src/assets/images/project_queue_system_1796207166940.jpg',
    summary:
      'Digital ticketing and multi-counter routing platform designed to eliminate lobby crowding and balance service desk workloads in banks, clinics, and registrar offices.',
    challenge:
      'High-traffic service halls experience uneven counter queues, skipped turns, and frustrated visitors when paper tickets or manual calling are used.',
    solution:
      'Created a kiosk ticket issuer, teller control console, and high-contrast lobby display board that automatically routes visitors by service category and tracks average wait times.',
    architectureSummary:
      'Centralized FIFO + priority queue scheduler pairing atomic ticket number generation with counter-assignment state broadcasting and daily throughput reporting.',
    stack: ['React', 'Node.js', 'Bootstrap', 'HTML', 'JSON', 'Web Audio Chime'],
    modules: [
      {
        name: 'Self-Service Kiosk Issuer',
        description: 'Touch-friendly service selection printing or displaying sequential category tokens (e.g. A104, B022).',
      },
      {
        name: 'Lobby Display & Audio Alert',
        description: 'High-contrast public screen calling active tickets to designated counters with clear visual routing.',
      },
      {
        name: 'Counter Agent Console',
        description: 'One-click Next, Recall, Transfer, and Complete actions with real-time wait duration telemetry.',
      },
    ],
    metrics: [
      { label: 'Wait Reduction', value: '42% Avg' },
      { label: 'Counter Routing', value: 'Multi-Desk' },
      { label: 'Priority Tiers', value: '3 Queues' },
    ],
  },
  {
    id: 'ict-curriculum-portal',
    title: 'Web Design & ICT Lab Curriculum Portal',
    category: 'ai-edtech',
    categoryLabel: 'EdTech & Curriculum',
    year: '2023',
    role: 'Curriculum Author & Developer',
    schematicType: 'curriculum',
    summary:
      'Structured learning and practical lab repository developed across 4 years of teaching Web Design & Development and ICT at Abune Gorgorios, Miskaye Hizunan, and Bole High School.',
    challenge:
      'High school and vocational IT students often lack offline-friendly structured lab sheets that bridge HTML/CSS syntax with real responsive layout projects.',
    solution:
      'Built a modular lesson and lab portal containing progressive web design exercises, interactive code challenges, grading rubrics, and project submission checklists.',
    architectureSummary:
      'Static-first web architecture engineered to run reliably in school computer labs even under constrained internet connectivity.',
    stack: ['HTML', 'Bootstrap', 'React', 'Node.js', 'JSON', 'Lab Rubrics'],
    modules: [
      {
        name: 'Progressive Web Design Tracks',
        description: 'Step-by-step modules covering semantic HTML, Flexbox/Grid layouts, and JavaScript DOM manipulation.',
      },
      {
        name: 'Practical Lab Assessments',
        description: 'Hands-on student deliverables with transparent evaluation criteria and starter templates.',
      },
    ],
    metrics: [
      { label: 'Teaching Span', value: '4+ Years' },
      { label: 'Schools Served', value: '3 Campuses' },
      { label: 'Lab Mode', value: 'Offline-Ready' },
    ],
  },
  {
    id: 'enterprise-asset-tracker',
    title: 'Enterprise Network & Asset Inventory Tracker',
    category: 'operations',
    categoryLabel: 'Systems Administration',
    year: '2022',
    role: 'System Administrator & Builder',
    schematicType: 'infrastructure',
    summary:
      'Internal IT asset, network endpoint, and maintenance logbook modeled on enterprise administration workflows at Sure Construction PLC.',
    challenge:
      'Tracking workstations, printers, software licenses, IP allocations, and hardware repair history across head-office departments and construction project sites in spreadsheets leads to lost asset accountability.',
    solution:
      'Developed an internal asset register mapping device serials, assigned staff, static IP reservations, preventative maintenance schedules, and support ticket resolution logs.',
    architectureSummary:
      'Relational inventory schema linking physical hardware assets, department custodians, network subnets, and timestamped maintenance audit trails.',
    stack: ['Node.js', 'React', 'Bootstrap', 'HTML', 'JSON', 'Linux Admin'],
    modules: [
      {
        name: 'Hardware & License Ledger',
        description: 'Tracks workstation specs, warranty dates, software seats, and department custody transfers.',
      },
      {
        name: 'Subnet & Endpoint Directory',
        description: 'Documents office routers, switches, access points, and static IP reservations for rapid troubleshooting.',
      },
    ],
    metrics: [
      { label: 'Audit Readiness', value: '100% Logged' },
      { label: 'Ticket Triage', value: 'Unified Log' },
      { label: 'Scope', value: 'HQ & Sites' },
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'web-teacher',
    role: 'Web Design & Development Teacher',
    organization: 'Technical & Secondary IT Instruction',
    period: '4 Years',
    type: 'education-work',
    location: 'Addis Ababa, Ethiopia',
    summary:
      'Led practical web engineering instruction for four years, guiding students from foundational markup and visual layout principles to interactive full-stack web applications.',
    highlights: [
      'Designed hands-on curricula covering HTML5, modern CSS, responsive design, JavaScript, and UI usability.',
      'Mentored student teams through capstone builds including school portals, local business sites, and interactive utilities.',
      'Established structured code review and project-based assessment rubrics for computer lab cohorts.',
    ],
  },
  {
    id: 'bole-highschool',
    role: 'IT Teacher',
    organization: 'Bole High School',
    period: 'Academic Appointment',
    type: 'education-work',
    location: 'Addis Ababa, Ethiopia',
    summary:
      'Delivered secondary Information Technology coursework, database fundamentals, and practical computing labs while supporting campus digital readiness.',
    highlights: [
      'Taught core IT concepts, algorithmic thinking, office productivity suites, and introductory programming.',
      'Maintained computer laboratory readiness and assisted faculty with digital instructional tools.',
    ],
  },
  {
    id: 'abune-gorgorios',
    role: 'ICT Teacher',
    organization: 'Abune Gorgorios School',
    period: 'Academic Appointment',
    type: 'education-work',
    location: 'Addis Ababa, Ethiopia',
    summary:
      'Instructed students in Information and Communications Technology, building foundational digital literacy, networking concepts, and structured problem solving.',
    highlights: [
      'Facilitated practical ICT lab sessions emphasizing safe computing, file systems, and web fundamentals.',
      'Prepared interactive instructional materials tailored to diverse grade levels.',
    ],
  },
  {
    id: 'miskaye-hizunan',
    role: 'ICT Teacher',
    organization: 'Miskaye Hizunan School',
    period: 'Academic Appointment',
    type: 'education-work',
    location: 'Addis Ababa, Ethiopia',
    summary:
      'Taught ICT curriculum and managed laboratory computing sessions, fostering early technical confidence and hands-on software fluency among students.',
    highlights: [
      'Guided students through hands-on spreadsheet modeling, presentation design, and web basics.',
      'Coordinated lab hardware upkeep and routine software updates across student workstations.',
    ],
  },
  {
    id: 'sure-construction',
    role: 'System Administrator',
    organization: 'Sure Construction PLC',
    period: 'Enterprise IT Operations',
    type: 'systems',
    location: 'Addis Ababa, Ethiopia',
    summary:
      'Administered corporate IT infrastructure, local area networks, user workstations, and enterprise data backups supporting engineering and administrative teams.',
    highlights: [
      'Managed LAN/Wi-Fi connectivity, router/switch configuration, and workstation provisioning across office departments.',
      'Implemented scheduled data backup procedures, endpoint security updates, and hardware troubleshooting.',
      'Supported staff with enterprise software deployment, printer/peripheral networking, and email administration.',
    ],
  },
];

export const SKILL_DOMAINS: SkillDomain[] = [
  {
    index: '01',
    title: 'Full-Stack Web Engineering',
    summary: 'Designing maintainable interfaces and backend APIs built for everyday operational reliability.',
    capabilities: [
      'React & Component-Based Frontend Architecture',
      'Node.js Backend Services & JSON REST APIs',
      'HTML5, Bootstrap & Responsive Grid Systems',
      'Role-Based Access Control & Session Security',
    ],
  },
  {
    index: '02',
    title: 'AI & Data Architecture',
    summary: 'Connecting structured relational records with practical AI workflows and clear reporting.',
    capabilities: [
      'AI-Assisted Academic & Operational Analytics',
      'PostgreSQL, MySQL & Relational Schema Design',
      'Automated Transcript, Invoice & Queue Ledgers',
      'Data Validation, Query Optimization & Reporting',
    ],
  },
  {
    index: '03',
    title: 'Systems & Network Administration',
    summary: 'Keeping enterprise offices, school computer labs, and multi-user networks resilient.',
    capabilities: [
      'Windows & Linux Server Administration',
      'LAN/WAN Routing, Switching & IP Management',
      'Workstation Provisioning & Hardware Diagnostics',
      'Backup Policies, Access Control & Endpoint Hygiene',
    ],
  },
  {
    index: '04',
    title: 'IT Pedagogy & Mentorship',
    summary: 'Translating complex technical concepts into clear, project-driven learning outcomes.',
    capabilities: [
      'Web Design & Development Curriculum Authoring',
      'Computer Lab Management & Practical Instruction',
      'Project-Based Student Assessment & Rubrics',
      'Technical Workshops & Faculty Digital Support',
    ],
  },
];
