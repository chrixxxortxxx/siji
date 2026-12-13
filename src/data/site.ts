/**
 * Personal details shown across the site.
 * Values in [brackets] are placeholders carried over from the design — replace them.
 */
export const site = {
  name: 'Christian James Ortouste',
  handle: 'cj.ortouste',
  role: 'IT Support | Aspiring Software Developer',
  tagline: 'BSIT student · Currently studying',
  location: 'Davao City, Philippines',
  school: 'Holy Cross of Davao College',
  photo: '/media/profile.jpg',
  /** Folder of head-turn photos, one per pose (center, up, up-right, …), used by the hero portrait. */
  gazePhotos: '/media/gaze',
  /** Matching silhouettes for the dark theme's light backing. */
  gazeMasks: '/media/gaze/mask',

  email: 'ceejayortouste@gmail.com',
  githubUser: 'chrixxxortxxx',
  facebookUser: 'InvOwned',
  /** Put your resume at public/resume.pdf, or change this path. */
  resumeUrl: '/resume.pdf',
} as const;

const isPlaceholder = (v: string) => v.startsWith('[');

export const links = {
  email: isPlaceholder(site.email) ? undefined : `mailto:${site.email}`,
  github: isPlaceholder(site.githubUser) ? undefined : `https://github.com/${site.githubUser}`,
  facebook: isPlaceholder(site.facebookUser) ? undefined : `https://www.facebook.com/${site.facebookUser}`,
};

export const emailConfigured = links.email !== undefined;

export interface Availability {
  /** What you're open to. */
  status: string;
  /** First month you can start, as YYYY-MM. Shown as "from January 2027" until then, "available now" after. */
  from: string;
  where: string;
}

/** Shown at the top of the hero and in Contact. Set to null once you're no longer looking. */
export const availability: Availability | null = {
  status: 'Open to OJT / internship',
  from: '2027-01',
  where: 'Davao City or remote',
};

export interface Experience {
  /** First year (or month and year) of the role. */
  start: string;
  /** Last year; leave out for a one-off engagement. */
  end?: string;
  /** Marks the role you're in now. */
  current?: boolean;
  /** Short context shown under the dates. */
  area: string;
  title: string;
  org: string;
  points: string[];
}

/** Newest first. */
export const experience: Experience[] = [
  {
    start: '2023',
    end: '2027',
    current: true,
    area: 'ICT / Technical Assistance',
    title: 'Student Assistant',
    org: 'Holy Cross of Davao College',
    points: [
      'Assist students, faculty, and staff with technical concerns',
      'Help with hardware and software troubleshooting',
      'Troubleshoot network issues: Wi-Fi, LAN connections, and network printers',
      'Support computer maintenance and technical tasks',
    ],
  },
  {
    start: 'May 2024',
    area: 'Maritime environment',
    title: 'Technical Assistance',
    org: 'Zuntek Pacific Development',
    points: [
      'Assisted with computer setup',
      'Helped prepare technical equipment',
      'Provided basic computer-related support',
    ],
  },
  {
    start: '2021',
    end: '2023',
    area: 'High school · ICT',
    title: 'ICT Student — 2D Animation',
    org: 'Leon Garcia Sr. National High School',
    points: [
      'Studied under the ICT track',
      'Made basic 2D animations',
      'Created hand-drawn, frame-by-frame animation',
    ],
  },
];

export const itSupportSkills: string[] = [
  'Hardware Troubleshooting',
  'Software Troubleshooting',
  'Computer Maintenance',
  'OS Configuration',
  'Software Installation',
  'Basic Networking',
  'Technical Assistance',
  'Peripheral Configuration',
  'Computer Diagnostics',
];
