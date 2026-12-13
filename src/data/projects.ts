import type { TechName } from './techIcons';

export type Category = 'web' | 'mobile' | 'ai' | 'business' | 'school' | 'personal';

export type StatusTone = 'live' | 'concept' | 'preview' | 'local' | 'unknown';

export interface Screenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface DetailSection {
  title: string;
  /** Paragraph text. */
  body?: string;
  /** Marks `body` as a placeholder still to be written. */
  placeholder?: boolean;
  bullets?: string[];
  /** Two-column feature list. */
  features?: string[];
  code?: string;
  screenshots?: Screenshot[];
}

export interface ProjectDetail {
  role: string;
  statusLine: string;
  sections: DetailSection[];
}

export interface Project {
  slug: string;
  num: string;
  title: string;
  /** Badges: the first is highlighted. */
  badge: string;
  kind: string;
  category: string;
  cats: Category[];
  status: string;
  statusTone: StatusTone;
  /** Short line used on the home page carousel. */
  summary: string;
  description: string;
  icon: string;
  shot: string;
  shotLabel: string;
  video?: string;
  tech: TechName[];
  live?: string;
  /** Shown in the home page carousel. */
  featured?: boolean;
  detail?: ProjectDetail;
}

export const projects: Project[] = [
  {
    slug: 'certichain',
    num: '01',
    title: 'CertiChain',
    badge: 'Capstone project',
    kind: 'Web app',
    category: 'Web Application · Capstone Project',
    cats: ['web', 'school'],
    status: 'Live',
    statusTone: 'live',
    summary: 'Online registrar services system for certificate requests and QR-based credential verification.',
    description:
      'Web-based online registrar services system that simplifies academic certificate requests and digital credential verification, with QR-based verification and audit history.',
    icon: '/media/certichain-icon.svg',
    shot: '/media/certichain.jpg',
    shotLabel: 'Live site',
    video: '/media/certichain.mp4',
    tech: ['React', 'Vite', 'JavaScript', 'Supabase'],
    live: 'https://onlineregistrar.vercel.app/',
    featured: true,
    detail: {
      role: '[Your role on the team]',
      statusLine: 'Live · onlineregistrar.vercel.app',
      sections: [
        {
          title: 'Overview',
          body: 'CertiChain is my main academic capstone project. Students request documents online, registrar staff process them, and anyone receiving a credential can verify it through a QR code.',
        },
        {
          title: 'Objectives',
          bullets: [
            'Move certificate requests online',
            'Let students track the status of each request',
            'Make credentials verifiable without contacting the registrar',
          ],
        },
        {
          title: 'Problem',
          body: '[Describe the manual request and verification process this replaces, in your own words.]',
          placeholder: true,
        },
        {
          title: 'Main features',
          features: [
            'Student account management',
            'Online document requests',
            'Academic credential submission',
            'Document request tracking',
            'Employee request processing',
            'Registrar management',
            'Document verification',
            'Digital record verification',
            'QR-based verification',
            'Document history & audit records',
          ],
        },
        {
          title: 'Technologies',
          body: 'React and Vite on the front end, Supabase for the database, authentication and storage.',
          code: "// example snippet slot — replace with real code\nconst { data } = await supabase\n  .from('document_requests')\n  .select('*')",
        },
        {
          title: 'Development process',
          body: '[How the team planned, designed and built it.]',
          placeholder: true,
        },
        {
          title: 'Interface screenshots',
          screenshots: [
            { src: '/media/certichain.jpg', alt: 'CertiChain landing page with student dashboard preview', caption: 'Landing page' },
            { src: '/media/certichain-verify.jpg', alt: 'CertiChain credential verification section', caption: 'QR / credential verification' },
          ],
        },
        { title: 'Technical challenges', body: '[A real problem you hit and how you solved it.]', placeholder: true },
        { title: 'Lessons learned', body: "[What you'd do differently next time.]", placeholder: true },
        { title: 'Future improvements', body: '[Planned features not yet built.]', placeholder: true },
      ],
    },
  },
  {
    slug: 'vault-lock',
    num: '02',
    title: 'Vault Lock',
    badge: 'Personal project',
    kind: 'Android',
    category: 'Android Application · Personal Project',
    cats: ['mobile', 'personal'],
    status: '[status]',
    statusTone: 'unknown',
    summary: 'Offline vault for passwords, cards and notes, with expenses, calendar and tasks built in.',
    description:
      'Offline mobile vault for passwords, cards, notes and files — with built-in expense tracking, a calendar and tasks. Encrypted on the device and auto-locks when idle.',
    icon: '/media/vaultlock-icon.svg',
    shot: '/media/vaultlock.jpg',
    shotLabel: 'App screenshots',
    video: '/media/vaultlock.mp4',
    tech: ['Kotlin', 'Android'],
    featured: true,
  },
  {
    slug: 'findit',
    num: '03',
    title: 'FindIt',
    badge: 'School project',
    kind: 'Android',
    category: 'Android Application · School Project',
    cats: ['mobile', 'school'],
    status: '[status]',
    statusTone: 'unknown',
    summary: 'Lost-and-found app for reporting and finding belongings around campus.',
    description:
      'Lost-and-found app for reporting, searching and managing lost and found belongings within a school community.',
    icon: '/media/findit-icon.svg',
    shot: '/media/findit.jpg',
    shotLabel: 'Concept mockup',
    video: '/media/findit.mp4',
    tech: ['Kotlin', 'Jetpack Compose', 'Firebase'],
    featured: true,
  },
  {
    slug: 'ai-automation-platform',
    num: '04',
    title: 'AI Automation Platform',
    badge: 'AI & automation',
    kind: 'Multi-agent',
    category: 'AI · Multi-Agent Automation · Web Application',
    cats: ['ai', 'web', 'personal'],
    status: 'Concept / ongoing',
    statusTone: 'concept',
    summary: 'Local AI agents that coordinate to automate social media content production.',
    description:
      'Platform where specialized local AI agents — manager, video editor, writer, SEO, publishing — coordinate to automate social media content production.',
    icon: '/media/ai-platform-icon.svg',
    shot: '/media/ai-platform.jpg',
    shotLabel: 'Concept mockup',
    video: '/media/ai-platform.mp4',
    tech: [],
  },
  {
    slug: 'ajz-signages',
    num: '05',
    title: 'AJZ Signages Website',
    badge: 'Business website',
    kind: 'Web',
    category: 'Business Website · Web Development',
    cats: ['business', 'web'],
    status: 'Preview site',
    statusTone: 'preview',
    summary: 'Business website for a Davao signage shop.',
    description:
      'Business website for a Davao signage shop: acrylic, LED, neon and 3D lettering showcases, a product carousel, a 4-step ordering guide and a consultation form that hands off to WhatsApp.',
    icon: '/media/ajz-icon.svg',
    shot: '/media/ajz.jpg',
    shotLabel: 'Live preview',
    video: '/media/ajz.mp4',
    tech: [],
    live: 'https://ajzservices.vercel.app/',
  },
  {
    slug: 'nfc-business-card',
    num: '06',
    title: 'NFC / QR Digital Business Card',
    badge: 'NFC / QR',
    kind: 'Web app',
    category: 'Web Application · NFC / QR',
    cats: ['web', 'business'],
    status: '[implemented / proposed]',
    statusTone: 'unknown',
    summary: 'Digital business cards shared through NFC or QR.',
    description:
      'Digital business cards shared through NFC or QR, with contact shortcuts, social links and a card management dashboard.',
    icon: '/media/nfc-card-icon.svg',
    shot: '/media/nfc-card.jpg',
    shotLabel: 'Concept mockup',
    video: '/media/nfc-card.mp4',
    tech: [],
  },
  {
    slug: 'doctors-appointment',
    num: '07',
    title: 'Doctors Appointment System',
    badge: 'Web application',
    kind: 'PHP · MySQL',
    category: 'Web Application · Healthcare',
    cats: ['web'],
    status: 'Local build',
    statusTone: 'local',
    summary: 'Appointment system for a dental clinic with admin, doctor and patient portals.',
    description:
      'Appointment system for a dental clinic (Dr. Dental Care Center) with admin, doctor and patient portals: doctor and session scheduling, online booking, patient records, billing, and a Stripe checkout in progress. Built on the open-source eDoc e-channeling base, extended with the clinic site and booking flow.',
    icon: '/media/doctors-icon.svg',
    shot: '/media/doctors.jpg',
    shotLabel: 'Real screens',
    video: '/media/doctors.mp4',
    tech: ['PHP', 'MySQL', 'JavaScript', 'HTML', 'CSS', 'Stripe'],
  },
];

export const categoryFilters: { id: Category | 'all'; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'web', label: 'Web Applications' },
  { id: 'mobile', label: 'Mobile Applications' },
  { id: 'ai', label: 'AI & Automation' },
  { id: 'business', label: 'Business Websites' },
  { id: 'school', label: 'School Projects' },
  { id: 'personal', label: 'Personal Projects' },
];

export const findProject = (slug: string | undefined): Project | undefined =>
  projects.find((p) => p.slug === slug);
