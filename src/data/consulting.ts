import type { IconName } from '../components/Icon';

/** A consulting service. They live in Supabase (consulting_services) and are edited at /admin. */
export interface ConsultingService {
  /** 0 for the built-in list below. */
  id: number;
  /** Order on the page, smallest first. */
  position: number;
  title: string;
  /** One of SERVICE_ICONS; anything else shows the briefcase. */
  icon: string;
  /** e.g. 'from ₱500' or '₱1,500/visit'. Null shows "Ask for a quote". */
  price: string | null;
  summary: string;
  /** Short points shown with check marks (up to five; three looks best). */
  points: string[];
  /** Hidden services are only visible in /admin. */
  published: boolean;
}

/** Icons you can pick for a service in /admin. */
export const SERVICE_ICONS: { name: IconName; label: string }[] = [
  { name: 'monitor', label: 'Computer' },
  { name: 'wifi', label: 'Wi-Fi' },
  { name: 'printer', label: 'Printer' },
  { name: 'wrench', label: 'Wrench' },
  { name: 'globe', label: 'Website' },
  { name: 'layout', label: 'Dashboard' },
  { name: 'code', label: 'Code' },
  { name: 'database', label: 'Database' },
  { name: 'smartphone', label: 'Phone' },
  { name: 'nfc', label: 'NFC' },
  { name: 'shield', label: 'Security' },
  { name: 'graduationCap', label: 'Training' },
  { name: 'briefcase', label: 'Briefcase' },
];

export const serviceIcon = (name: string): IconName => SERVICE_ICONS.find((i) => i.name === name)?.name ?? 'briefcase';

export const consultingIntro =
  'I help students, homes, small businesses and offices with their computers, networks and software — fixing what’s broken, setting things up, and building the websites and apps they need. Here’s how I can help.';

export const consultingWhere = 'Based in Davao City: on-site around Davao, or remote for websites and apps.';

export const consultingMore = '…plus one-off fixes, setups and small tasks. Not sure what you need? Just ask.';

/** Budget choices in the inquiry form. */
export const budgetOptions = ['Not sure yet', 'Under ₱2,000', '₱2,000–₱10,000', '₱10,000–₱30,000', '₱30,000+'];

/**
 * Shown only if the database can't be reached (or Supabase isn't set up on a
 * local checkout). The real list is the one you edit at /admin.
 */
export const fallbackServices: ConsultingService[] = [
  {
    title: 'IT Support & Troubleshooting',
    icon: 'monitor',
    summary: 'Slow, broken or misbehaving computers: I find the hardware or software problem and fix it.',
    points: ['Hardware & software fixes', 'OS setup & installs', 'Maintenance & diagnostics'],
  },
  {
    title: 'Network Setup',
    icon: 'wifi',
    summary: 'Getting Wi-Fi, LAN connections and network printers working, and keeping them working, at home, in the office or in a lab.',
    points: ['Wi-Fi & LAN', 'Network printers', 'Connection troubleshooting'],
  },
  {
    title: 'Business Websites',
    icon: 'globe',
    summary: 'Mobile-friendly websites for shops and small businesses, with an enquiry form that reaches you where you already chat.',
    points: ['Works on any phone', 'Enquiry & contact forms', 'Hosted and live'],
  },
  {
    title: 'Web Systems',
    icon: 'layout',
    summary: 'Custom web apps for requests, bookings and records, with logins, a database and an admin side, like CertiChain.',
    points: ['Logins & user roles', 'Database & admin dashboard', 'Payments & email notices'],
  },
  {
    title: 'NFC / QR Business Cards',
    icon: 'nfc',
    summary: 'Tap-or-scan cards that open your profile and save your contact in one step. Edit your details any time without reprinting.',
    points: ['NFC & QR', 'Save to contacts', 'Editable anytime'],
  },
  {
    title: 'Mobile & Desktop Apps',
    icon: 'smartphone',
    summary: 'Android apps from idea to installable APK, like FindIt for campus lost-and-found, plus Windows builds when you need them.',
    points: ['Android apps', 'Login & cloud data', 'Windows desktop'],
  },
].map((s, i) => ({ ...s, id: 0, position: i + 1, price: null, published: true }));
