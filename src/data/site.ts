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
  /** Folder of 9 head-turn photos (center, up, up-right, …) used by the hero portrait. */
  gazePhotos: '/media/gaze',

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

export interface Experience {
  period: string;
  title: string;
  org: string;
  points: string[];
  current?: boolean;
}

export const experience: Experience[] = [
  {
    period: '2023 – 2027 · ICT / Technical Assistance',
    title: 'Student Assistant',
    org: 'Holy Cross of Davao College',
    current: true,
    points: [
      'Assist students, faculty, and staff with technical concerns',
      'Help with hardware and software troubleshooting',
      'Support computer maintenance and technical tasks',
    ],
  },
  {
    period: 'May 2024 · Maritime environment',
    title: 'Technical Assistance',
    org: 'Zuntek Pacific Development',
    points: [
      'Assisted with computer setup',
      'Helped prepare technical equipment',
      'Provided basic computer-related support',
    ],
  },
  {
    period: '2021 – 2023 · High school · ICT',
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
