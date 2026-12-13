export interface Certification {
  title: string;
  issuer: string;
  /** Month and year it was issued. */
  date: string;
  /** One line on what it was for, as stated on the certificate. */
  detail: string;
  /** Base name under /media/certs/: <image>.webp (full size) and <image>-thumb.webp. */
  image: string;
  /** The issuer's own page for this certificate, if it has one. */
  verifyUrl?: string;
}

const CERTS_DIR = '/media/certs';
export const certImage = (c: Certification) => `${CERTS_DIR}/${c.image}.webp`;
export const certThumb = (c: Certification) => `${CERTS_DIR}/${c.image}-thumb.webp`;

/** Newest first. */
export const certifications: Certification[] = [
  {
    title: 'Educational Tour in Cebu and Bohol',
    issuer: 'World of Adventures Travel and Tours',
    date: 'November 2025',
    detail:
      'Company visits to Worldtech Information Solutions, Rivan IT Cebu, Mata Technologies, CodeChum (CIT-U Wildcat Innovation Labs) and Bohol’s Telephone and Radio System Integrated Emergency Response.',
    image: 'edu-tour-cebu-bohol',
  },
  {
    title: 'Full Mission Bridge Simulator System installation',
    issuer: 'Holy Cross of Davao College · DMU SIM',
    date: 'August 2025',
    detail:
      'Attended and took part in installing the VDragon 5000 ship-handling, ECDIS radar and SmartLoad cargo-handling simulators for the College of Maritime Education.',
    image: 'dmu-bridge-simulator',
  },
  {
    title: 'Information Management (CC105)',
    issuer: 'CodeChum',
    date: 'May 2025',
    detail: 'Course completion certificate from the college’s CodeChum programming platform.',
    image: 'codechum-information-management',
    verifyUrl: 'https://hcdc.codechum.com/certificates/11074',
  },
  {
    title: 'Python Development and Python Programming Fundamentals',
    issuer: 'Udemy · MTF Institute',
    date: 'June 2024',
    detail: 'Online course, 3 hours.',
    image: 'udemy-python',
    verifyUrl: 'https://ude.my/UC-aa20b325-1667-4a6f-98c9-ae3179744a91',
  },
  {
    title: 'The Complete C Programming Course for Basic to Expert',
    issuer: 'Udemy · Maria EduCare',
    date: 'June 2024',
    detail: 'Online course, 2 hours.',
    image: 'udemy-c',
    verifyUrl: 'https://ude.my/UC-115d1612-59eb-4899-a87b-21ad794e5b70',
  },
  {
    title: 'React.JS Crash Course: The Complete Course for Beginners',
    issuer: 'Udemy · Meta Brains',
    date: 'June 2024',
    detail: 'Online course, 2 hours.',
    image: 'udemy-react',
    verifyUrl: 'https://ude.my/UC-a1c0dde4-f9a7-458e-8035-7d6551ab288a',
  },
];
