import type { IconName } from '../components/Icon';

export interface Service {
  title: string;
  icon: IconName;
  /** e.g. 'from ₱500' or '₱1,500/visit'. Leave out to show "Ask for a quote". */
  price?: string;
  summary: string;
  /** Three short points shown with check marks. */
  points: [string, string, string];
}

export const servicesIntro =
  'I help students, homes, small businesses and offices with their computers, networks and software — fixing what’s broken, setting things up, and building the websites and apps they need. Here’s how I can help.';

export const servicesWhere = 'Based in Davao City: on-site around Davao, or remote for websites and apps.';

export const services: Service[] = [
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
];

export const servicesMore = '…plus one-off fixes, setups and small tasks. Not sure what you need? Just ask.';

/** Budget choices in the inquiry form. */
export const budgetOptions = ['Not sure yet', 'Under ₱2,000', '₱2,000–₱10,000', '₱10,000–₱30,000', '₱30,000+'];
