export type CertCategory = 'Courses' | 'Training & events';

export interface Certification {
  title: string;
  /** Who issued it, as shown on the card. */
  issuer: string;
  /** When it was issued, as YYYY-MM. */
  issued: string;
  /** One of the few shown on the home page; the rest are on /certifications. */
  featured?: boolean;
  category: CertCategory;
  /** What it was for, as stated on the certificate. Shown in the viewer caption. */
  detail: string;
  /** Full-size certificate: /media/certs/<image>.webp */
  image: string;
  /** Issuer logo (square). */
  logo: string;
  /** The issuer's own page for this certificate, if it has one. */
  verifyUrl?: string;
}

export const certImage = (c: Certification) => `/media/certs/${c.image}.webp`;
export const certYear = (c: Certification) => c.issued.slice(0, 4);
/** "November 2025" */
export const certDate = (c: Certification) => {
  const [year, month] = c.issued.split('-').map(Number);
  return new Date(year ?? 0, (month ?? 1) - 1, 1).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
};

const LOGOS = '/media/certs/logos';

/** Category order on the page. */
export const certCategories: CertCategory[] = ['Courses', 'Training & events'];

/** Newest first within each category. */
export const certifications: Certification[] = [
  {
    title: 'Information Management (CC105)',
    issuer: 'CodeChum',
    issued: '2025-05',
    category: 'Courses',
    detail: 'Course completion on the college’s CodeChum platform',
    image: 'codechum-information-management',
    featured: true,
    logo: `${LOGOS}/codechum.webp`,
    verifyUrl: 'https://hcdc.codechum.com/certificates/11074',
  },
  {
    title: 'Python Development and Python Programming Fundamentals',
    issuer: 'Udemy',
    issued: '2024-06',
    category: 'Courses',
    detail: 'MTF Institute · 3 hours',
    image: 'udemy-python',
    logo: `${LOGOS}/udemy.svg`,
    verifyUrl: 'https://ude.my/UC-aa20b325-1667-4a6f-98c9-ae3179744a91',
  },
  {
    title: 'The Complete C Programming Course for Basic to Expert',
    issuer: 'Udemy',
    issued: '2024-06',
    category: 'Courses',
    detail: 'Maria EduCare · 2 hours',
    image: 'udemy-c',
    logo: `${LOGOS}/udemy.svg`,
    verifyUrl: 'https://ude.my/UC-115d1612-59eb-4899-a87b-21ad794e5b70',
  },
  {
    title: 'React.JS Crash Course: The Complete Course for Beginners',
    issuer: 'Udemy',
    issued: '2024-06',
    category: 'Courses',
    detail: 'Meta Brains · 2 hours',
    image: 'udemy-react',
    logo: `${LOGOS}/udemy.svg`,
    verifyUrl: 'https://ude.my/UC-a1c0dde4-f9a7-458e-8035-7d6551ab288a',
  },
  {
    title: 'Educational Tour in Cebu and Bohol',
    issuer: 'World of Adventures Travel and Tours',
    issued: '2025-11',
    category: 'Training & events',
    detail:
      'Company visits to Worldtech Information Solutions, Rivan IT Cebu, Mata Technologies, CodeChum and Bohol’s Telephone and Radio System Integrated Emergency Response',
    image: 'edu-tour-cebu-bohol',
    featured: true,
    logo: `${LOGOS}/watt.webp`,
  },
  {
    title: 'Full Mission Bridge Simulator System installation',
    issuer: 'Holy Cross of Davao College · DMU SIM',
    issued: '2025-08',
    category: 'Training & events',
    detail: 'Took part in installing the VDragon 5000 ship-handling, ECDIS radar and SmartLoad cargo simulators',
    image: 'dmu-bridge-simulator',
    featured: true,
    logo: `${LOGOS}/hcdc.webp`,
  },
];

/** Shown on the home page, newest first. */
export const featuredCertifications = certifications
  .filter((c) => c.featured)
  .sort((a, b) => b.issued.localeCompare(a.issued));
