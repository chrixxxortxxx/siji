import type { TechName } from './techIcons';

export type Category = 'web' | 'mobile' | 'ai' | 'business' | 'school' | 'personal';

export type StatusTone = 'live' | 'concept' | 'preview' | 'local' | 'unknown';

export interface Screenshot {
  src: string;
  alt: string;
  caption: string;
  /** Optional second, quieter caption line in the viewer. */
  note?: string;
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
  /** 'phone' shows tall phone screens whole, side by side, instead of cropped tiles. */
  screenshotLayout?: 'phone';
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
      role: 'Full-stack Developer',
      statusLine: 'Live · onlineregistrar.vercel.app',
      sections: [
        {
          title: 'Overview',
          body: 'CertiChain is my main academic capstone project, built for the registrar of Holy Cross of Davao College. Students request documents online, registrar staff process them, and anyone receiving a credential can verify it through a QR code. It has five portals: student, employee, registrar head / admin, superadmin, and a public verification page that needs no login.',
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
          body: 'Requesting an official document meant dealing with the registrar in person: asking for it, following up on it and coming back to claim it, with no way to see where a request stood. And a school or employer receiving a transcript or certificate had no way to confirm it was genuine without contacting the registrar.',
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
          body: 'React and Vite on the front end, deployed on Vercel. Supabase provides the Postgres database, authentication, file storage and 12 Edge Functions (credential verification, notification emails, claim reminders and more). Access rules live in the database as row-level security policies. Below is part of the public verification function: it rate-limits each visitor, then checks the credential’s signature.',
          code: "// supabase/functions/verify-credential/index.ts\nconst { count } = await supabaseAdmin\n  .from('credential_verification_attempts')\n  .select('attempt_id', { count: 'exact', head: true })\n  .eq('ip_address', ip)\n  .gte('created_at', windowStart)\n\nif ((count || 0) >= MAX_ATTEMPTS) {\n  return json({ rateLimited: true, message: 'Too many verification attempts. Please try again in a few minutes.' }, 429)\n}\n\nconst { data: signatureValid } = await supabaseAdmin\n  .rpc('verify_credential_signature', { p_credential_number: credentialNumber.trim() })",
        },
        {
          title: 'Development process',
          body: 'The first version (July–August 2026) was a PHP and MySQL app running on XAMPP. In late August I rebuilt it from scratch as a React single-page app on Supabase. The rebuild went through 683 commits and 71 database migrations in its first month. I wrote most of it, with one teammate contributing. The system flow, from student registration to request, verification, signing, claiming and public verification, is written up in a separate data-flow and user-roles document.',
        },
        {
          title: 'Interface screenshots',
          screenshots: [
            { src: '/media/certichain.jpg', alt: 'CertiChain landing page with student dashboard preview', caption: 'Landing page' },
            { src: '/media/certichain-verify.jpg', alt: 'CertiChain credential verification section', caption: 'QR / credential verification' },
          ],
        },
        {
          title: 'Technical challenges',
          bullets: [
            'Tamper-evident credentials: verification first trusted whatever row was in the database, so a credential edited directly in the database would still show as valid. Each credential now gets an HMAC-SHA256 signature when it is issued. The signing key is kept in Supabase Vault and never reaches the app, and the public verify page checks the signature on every lookup.',
            'Abuse of the public page: anyone can verify without logging in, so the verification function allows 20 attempts per IP address every 10 minutes.',
            'Row-level security cycles: making some document types require a purpose had to be enforced in the database, not just in the form. A plain policy check created a loop between the request and document-type policies, which Postgres rejects as infinite recursion. A small SECURITY DEFINER function reads the setting without going through those policies, which breaks the loop.',
            'The queue display calls the next student with a sound, but browsers block audio until someone interacts with the page, so the display asks for one tap to unlock sound.',
          ],
        },
      ],
    },
  },
  {
    slug: 'vault-lock',
    num: '02',
    title: 'Vault Lock',
    badge: 'Personal project',
    kind: 'Android · Windows',
    category: 'Mobile & Desktop Application · Personal Project',
    cats: ['mobile', 'personal'],
    status: 'Released',
    statusTone: 'live',
    summary: 'Offline vault for passwords, cards and notes, with expenses, calendar and tasks built in.',
    description:
      'Offline vault for passwords, cards, notes and files, with built-in expense tracking, a calendar and tasks. It runs on Android and Windows, encrypts everything on the device and locks itself when idle.',
    icon: '/media/vaultlock-icon.svg',
    shot: '/media/vaultlock.jpg',
    shotLabel: 'App screenshots',
    video: '/media/vaultlock.mp4',
    tech: ['TypeScript', 'React', 'Electron', 'Capacitor', 'Android'],
    featured: true,
    detail: {
      role: 'Solo developer',
      statusLine: 'Released · v1.0.72 (Android APK)',
      sections: [
        {
          title: 'Overview',
          body: 'Vault Lock (VaultLocks in the app) is my offline password vault. One React and TypeScript codebase runs as a Windows app (Electron) and an Android app (Capacitor). Both use the same encrypted vault file, so a backup made on a PC restores on a phone and the other way round. There is no account and no cloud, and all network access is blocked.',
        },
        {
          title: 'Objectives',
          bullets: [
            'Keep secrets on the device only: no internet, no account, no cloud, no telemetry',
            'Use standard, well-reviewed cryptography rather than anything home-made',
            'Use one vault format across devices, with encrypted backups that move between them',
          ],
        },
        {
          title: 'Main features',
          features: [
            'Passwords, bank cards, PINs and recovery codes',
            '13 categories, from banking and e-wallets to IDs',
            'Encrypted file attachments',
            'Password generator and strength meter',
            'Expense tracking',
            'Calendar and tasks with reminders',
            'Bulk note import, or Share → VaultLocks on Android',
            'Fingerprint or 4-digit PIN unlock',
            'Auto-lock when idle or sent to the background',
            'Duplicate finder and trash',
            'Encrypted backups that restore on any device',
            'Keyboard shortcuts on desktop',
          ],
        },
        {
          title: 'Technologies',
          body: 'TypeScript and React for the interface, Electron for Windows and Capacitor for Android. The key is derived from the master password with Argon2id (64 MiB memory, 3 passes) through hash-wasm, and the vault is encrypted with AES-256-GCM. Vitest runs the security and functionality tests, and GitHub Actions builds and signs the APK on every push. This is the vault file format: everything sensitive is inside the ciphertext.',
          code: '{\n  "format": "VAULTLOCKS", "version": 1, "kind": "vault" | "backup",\n  "createdAt": "...",\n  "kdf":    { "name": "argon2id", "memoryKiB", "iterations", "parallelism", "salt" },\n  "cipher": { "name": "aes-256-gcm", "nonce", "tag" },\n  "hint":   string | null,          // optional, user-chosen, NOT secret\n  "ciphertext": "<base64>"           // AES-256-GCM( JSON payload )\n}',
        },
        {
          title: 'Development process',
          body: 'I started it at the beginning of October 2026. Every push to the main branch is built by GitHub Actions and published as a release with its checksums, which gave 63 releases between v1.0.5 (2 October) and v1.0.72 (11 December 2026). The security design and threat model are written up in the repository’s SECURITY.md, and the code is covered by 27 Vitest test files.',
        },
        {
          title: 'Interface screenshots',
          body: 'Screens from the Android app. People’s names and card numbers are blurred.',
          screenshotLayout: 'phone',
          screenshots: [
            { src: '/media/vaultlock/account.webp', alt: 'GCash e-wallet account showing its card, balance, money in and out, and transaction history', caption: 'Account & history' },
            { src: '/media/vaultlock/expense.webp', alt: 'Add expense screen with receipt scanning, categories and the account to pay with', caption: 'Adding an expense' },
            { src: '/media/vaultlock/edit-account.webp', alt: 'Edit account screen with card photo, card theme colours and card network options', caption: 'Editing an account card' },
            { src: '/media/vaultlock/password.webp', alt: 'New password entry with username, password generator, strength meter, website, tags and attachments', caption: 'New password' },
            { src: '/media/vaultlock/note.webp', alt: 'New secure note, encrypted at rest and hidden by default when viewing', caption: 'New secure note' },
          ],
        },
        {
          title: 'Technical challenges',
          bullets: [
            'Never lose the vault: every save writes a temporary file, syncs it to disk and then renames it, so a crash or power cut leaves either the old vault or the new one, never a half-written file.',
            'Tamper-proof settings: the key-derivation settings, salt and hint are bound into AES-GCM’s authenticated data, so editing them (for example to weaken the key derivation) makes decryption fail. Settings read from a file are also bounds-checked, which stops downgrades and denial-of-service attacks through hostile backups.',
            'Safe master-password change: the vault is re-encrypted with a new salt and decrypted again in memory to check it. Only then is the file replaced, so a failure at any step leaves the original untouched.',
            'Android hardening: screenshots and the recent-apps preview are blocked, copied secrets are marked sensitive and cleared automatically, and app data is excluded from Android cloud backup.',
          ],
        },
        {
          title: 'Known limitations',
          bullets: [
            'JavaScript strings cannot be wiped from memory, so a revealed password lives briefly in memory. Keys and password bytes are kept in buffers that can be wiped.',
            'The unlock-attempt limit only slows guessing in the app. Offline attacks on a copied file are left to Argon2id.',
            'The optional password hint is stored unencrypted by design, and the app refuses hints that contain the password.',
          ],
        },
      ],
    },
  },
  {
    slug: 'findit',
    num: '03',
    title: 'FindIt',
    badge: 'School project',
    kind: 'Android',
    category: 'Android Application · School Project',
    cats: ['mobile', 'school'],
    status: 'Completed',
    statusTone: 'local',
    summary: 'Lost-and-found app for reporting and finding belongings around campus.',
    description:
      'Lost-and-found app for a school community: report lost or found items with photos, search the reports, chat with the finder or owner, and confirm the handover by scanning a QR code.',
    icon: '/media/findit-icon.svg',
    shot: '/media/findit.jpg',
    shotLabel: 'Concept mockup',
    video: '/media/findit.mp4',
    tech: ['Kotlin', 'Jetpack Compose', 'Firebase'],
    featured: true,
    detail: {
      role: 'Developer',
      statusLine: 'Completed · class project (November 2026)',
      sections: [
        {
          title: 'Overview',
          body: 'FindIt is an Android lost-and-found app for students. Anyone who loses or finds something posts a report with a photo. Others can search the reports and message the poster in the app, and the two students confirm the handover by scanning each other’s QR code.',
        },
        {
          title: 'Main features',
          features: [
            'Sign up and log in with a student profile',
            'Report a lost or found item with a photo',
            'Home feed with search',
            'Item details with a lost / found status',
            'My Posts: filter by lost / found and delete',
            'In-app chat with unread counts',
            'Contact card with the email or phone the user chose to share',
            'QR handover verification between the two students',
            'Profile with photo and student ID',
          ],
        },
        {
          title: 'Technologies',
          body: 'Kotlin with Jetpack Compose (Material 3) for the interface. Firebase Authentication handles accounts, the Firebase Realtime Database stores reports, chats and verifications, and Firebase Storage keeps the photos. Coil loads images, and ZXing scans the QR codes. When a student scans the other student’s code, the app checks that it belongs to this chat and this person before it records the handover:',
          code: '// The QR must belong to THIS chat and THIS person.\nval parts = raw.split(":")\nval valid = parts.size == 4 && parts[0] == "findit" && parts[1] == "verify" &&\n        parts[2] == chatId && parts[3] == target.otherId\nif (!valid) {\n    Toast.makeText(context, "This QR code is not for ${target.otherName}", Toast.LENGTH_LONG).show()\n    return@rememberLauncherForActivityResult\n}',
        },
        {
          title: 'Technical challenges',
          bullets: [
            'Proving the item changed hands: each chat shows a QR code that encodes the chat and the user. Scanning a code from a different chat or a different person is rejected, and a successful scan records the verification and posts a message in the chat.',
            'Unread messages: each user keeps a per-chat list with an unread count, so the inbox can show new messages without loading every conversation.',
            'ZXing’s default scanner opens in landscape, so the app uses a scanner screen locked to portrait.',
          ],
        },
      ],
    },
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
    detail: {
      role: 'Concept and design',
      statusLine: 'Concept / ongoing',
      sections: [
        {
          title: 'Overview',
          body: 'An idea I’m developing: instead of one AI tool doing everything, a team of specialised AI agents running locally that each own one step of producing social media content, coordinated by a manager agent. The preview above is the concept mockup of its content pipeline.',
        },
        {
          title: 'Planned agents',
          bullets: [
            'Manager: splits the work into tasks and coordinates the other agents',
            'Video editor: cuts and prepares the video content',
            'Writer: drafts captions and copy',
            'SEO: picks keywords and tags',
            'Publishing: schedules and posts the finished content',
          ],
        },
        {
          title: 'Status',
          body: 'This is still at the concept stage. No code has been published yet, so the tech stack isn’t listed.',
        },
      ],
    },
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
    tech: ['HTML', 'CSS', 'JavaScript'],
    live: 'https://ajzservices.vercel.app/',
    detail: {
      role: 'Web developer',
      statusLine: 'Preview site · ajzservices.vercel.app',
      sections: [
        {
          title: 'Overview',
          body: 'A website for AJZ Signages Making Services, a signage and printing shop in Agdao, Davao City. It shows what the shop makes (acrylic signs, LED and neon boxes, 3D lettering, nameplates), explains how ordering works, and turns visitor interest into a WhatsApp conversation with the shop.',
        },
        {
          title: 'Main features',
          features: [
            'Product range with starting prices',
            'Product carousel with gallery and quote buttons',
            '4-step ordering guide',
            'Consultation form that hands off to WhatsApp',
            'Gallery of finished work',
            'Articles with tips and inspiration',
            '“Request a Quotation” shortcut in the header',
            'Mobile-friendly layout',
          ],
        },
        {
          title: 'Technologies',
          body: 'A single static page in plain HTML, CSS and JavaScript, with no framework and no build step, hosted on Vercel. The consultation form builds a WhatsApp message from the visitor’s name, product and request, so every enquiry reaches the shop in a chat app it already uses.',
        },
        {
          title: 'Interface screenshots',
          screenshots: [
            { src: '/media/ajz-products.jpg', alt: 'AJZ website products section with custom 3D lettering, neon box and nameplate cards', caption: 'Products & services' },
            { src: '/media/ajz-order.jpg', alt: 'AJZ website 4-step ordering guide above the consultation form', caption: 'Ordering guide & consultation form' },
          ],
        },
        {
          title: 'Future improvements',
          body: 'Add AJZ’s business WhatsApp number. The consultation form is ready, but until the number is set it shows a notice instead of opening WhatsApp.',
        },
      ],
    },
  },
  {
    slug: 'nfc-business-card',
    num: '06',
    title: 'NFC / QR Digital Business Card',
    badge: 'NFC / QR',
    kind: 'Web app',
    category: 'Web Application · NFC / QR',
    cats: ['web', 'business'],
    status: 'Live',
    statusTone: 'live',
    summary: 'Digital business cards shared through NFC or QR.',
    description:
      'Digital business cards shared through NFC or QR, with contact shortcuts, social links and a card management dashboard. A version of it is live as the calling card of AJZ Signages.',
    icon: '/media/nfc-card-icon.svg',
    shot: '/media/nfc-card.jpg',
    shotLabel: 'Concept mockup',
    video: '/media/nfc-card.mp4',
    tech: ['Next.js', 'React', 'TypeScript', 'Supabase'],
    live: 'https://ajz-services.vercel.app/',
    detail: {
      role: 'Solo developer',
      statusLine: 'Live · AJZ calling card',
      sections: [
        {
          title: 'Overview',
          body: 'Tap an NFC card or scan its QR code, and the phone opens a digital business card with one-tap buttons to call, message, email, save the contact, open socials or maps, leave a Google review and share. No app or account is needed. I built it in three parts:',
          bullets: [
            'TapReview card (Next.js + Supabase): every printed card has a permanent code, so editing the profile changes what the card shows without reprinting it.',
            'TapReview platform (React + Vite + Supabase): businesses manage their branches, NFC cards, QR codes and Google Review link and see analytics. Admins see every card on a map of the Philippines and can reassign or replace cards.',
            'AJZ calling card: a live version for AJZ Signages, with call and save-contact buttons, Google reviews and a downloadable QR code.',
          ],
        },
        {
          title: 'Main features',
          features: [
            'Call, message and email with details prefilled',
            'Copy-number fallback where calling isn’t supported',
            'Save Contact as a vCard with photo and socials',
            'WhatsApp, Viber and Messenger buttons',
            'Google Maps without asking for the visitor’s location',
            'Print-ready QR codes as large PNG or SVG',
            'NFC taps and QR scans counted separately',
            'Disabled, expired or replaced cards show a neutral page',
            'Dashboard for cards, branches and analytics',
            'Map of every card across the Philippines',
          ],
        },
        {
          title: 'Technologies',
          body: 'The card is a Next.js (App Router) app in TypeScript on Supabase. Its API routes generate the vCard and the QR codes. The platform is React + Vite on Supabase (Postgres, Auth, row-level security), with Leaflet and OpenStreetMap for the map and Recharts for the charts. Every link a card owner enters goes through one check:',
          code: '/**\n * URL validation and normalization for owner-configured links.\n *\n *  - Only https URLs leave this module (http is upgraded; javascript:, data:,\n *    vbscript:, file:, blob: and every other scheme are rejected).\n *  - Known platforms must point at that platform\'s own domains, so a "Facebook"\n *    button can never lead somewhere else.\n */\nexport const PLATFORMS: Record<Platform, PlatformSpec> = {\n  facebook: {\n    label: "Facebook",\n    hosts: ["facebook.com", "fb.com", "fb.me"],\n    handleUrl: (h) => `https://facebook.com/${h}`,\n  },\n  // …\n}',
        },
        {
          title: 'Development process',
          body: 'Built in October 2026. I started with the management platform, which also has a demo mode that runs entirely in the browser on sample Philippine data, so it can be tried without a database. Then came the public card, and then AJZ’s live calling card.',
        },
        {
          title: 'Interface screenshots',
          screenshots: [
            { src: '/media/nfc-ajz-card.jpg', alt: 'AJZ Signages digital calling card on two phone screens: contact buttons, services and Google reviews', caption: 'AJZ calling card (live)' },
          ],
        },
        {
          title: 'Technical challenges',
          bullets: [
            'Saving contacts on every phone: social links are written into the vCard three ways (iOS social profiles, labelled URLs and a list in the notes), because some contact apps drop fields they don’t recognise.',
            'Private analytics: only the card, event type, button and time are stored, with no IP address, device or location. Scans, taps, views and contact downloads are recorded on the server, so they can’t be faked from the page.',
            'Cards that never need reprinting: the QR code holds a permanent card code and the profile is looked up on every scan. High error correction keeps it readable on scratched stickers and laminated table tents.',
          ],
        },
      ],
    },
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
    detail: {
      role: 'Developer',
      statusLine: 'Local build · runs on XAMPP',
      sections: [
        {
          title: 'Overview',
          body: 'An online appointment system for a dental clinic, Dr. Dental Care Center. It is built on eDoc, an open-source PHP e-channeling project by hshnudr, which provides the admin, doctor and patient portals. I extended it with the clinic’s own website, an online booking flow and the start of online payment.',
        },
        {
          title: 'Main features',
          features: [
            'Clinic website: home, about and services pages',
            'Online booking for patients',
            'Admin: add, edit and remove doctors',
            'Admin: schedule and remove doctor sessions',
            'Doctors: view appointments and sessions',
            'Patients: browse doctors and book sessions',
            'Patient records and booking history',
            'Billing page with Stripe Checkout (in progress)',
          ],
        },
        {
          title: 'What I added to eDoc',
          bullets: [
            'The Dr. Dental Care Center public site (home, about and services pages)',
            'A booking page and its processing script',
            'A billing page and a Stripe Checkout integration, installed through Composer',
          ],
        },
        {
          title: 'Technologies',
          body: 'PHP and MySQL running on XAMPP, with HTML, CSS and JavaScript on the front end. Payments use Stripe Checkout through the stripe-php library: the server creates a checkout session and sends the patient to Stripe’s hosted payment page.',
          code: '$checkout_session = \\Stripe\\Checkout\\Session::create([\n  "mode" => "payment",\n  "success_url" => "http://localhost/doctors-appointment-system/success.php",\n  "line_items" => [\n    // …\n  ],\n]);\n\nheader("Location: " . $checkout_session->url);',
        },
        {
          title: 'Future improvements',
          body: 'Connect Stripe Checkout to real bookings. It currently charges fixed sample items and returns to a local success page, so it is a working test of the payment flow rather than live billing.',
        },
      ],
    },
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
