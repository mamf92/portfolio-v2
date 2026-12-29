export const about = {
  heading: 'Hi, I’m Martin Fischer',
  /** A short "what I am up to" line under the intro. Keep it fresh. */
  now: 'Getting ready for e-commerce at Plantasjen, and timing AI assistants in my WebMCP demo shop.',
  description:
    'I’m a frontend developer at DNB, and in January I start as a fullstack developer at Plantasjen, working on their e-commerce. I came to code from the classroom, so I care a lot about clear interfaces that work for everyone.',
};

/** The project shown big under Experience. The rest go in the grid below. */
export const featuredProjectId = 'boardgameclub';

export const contactProfile = {
  heading: 'A coffee with opportunities?',
  description:
    "Get in touch through LinkedIn, check out my work on GitHub, or send me an email. I'll get back to you as quickly as I can :)",
  imageUrl: '/assets/images/profile-picture.webp',
  imageAlt: 'Martin Fischer smiling with a neutral background.',
  linkedinUrl: 'https://www.linkedin.com/in/mamf92/',
  githubUrl: 'https://github.com/mamf92',
  email: 'mamfischer@proton.me',
};

/**
 * One stop on the Experience timeline. `past` is greyed out, `done` and
 * `current` are pink, and `next` is drawn dashed as something upcoming.
 * Notes on `past` stops are hidden on small screens to keep it short.
 */
export type TimelineStop = {
  title: string;
  /** Where it was. Leave out when it adds nothing for a reader. */
  place?: string;
  period: string;
  note: string;
  status: 'past' | 'done' | 'current' | 'next';
};

export const experienceSection = {
  title: 'Experience',
  timeline: [
    {
      title: 'Teacher',
      period: '2021 to 2024',
      note: 'Where I learned to explain things simply and keep the user in mind',
      status: 'past',
    },
    {
      title: 'Frontend studies',
      place: 'Noroff',
      period: '2024 to 2026',
      note: 'Real projects, from idea to finished product',
      status: 'past',
    },
    {
      title: 'Summer Intern',
      place: 'DNB',
      period: 'June to August 2026',
      note: 'Joined the business credit team',
      status: 'done',
    },
    {
      title: 'Junior Frontend Developer',
      place: 'DNB',
      period: 'September 2026 to now',
      note: 'Building the credit hub businesses use for their loans',
      status: 'current',
    },
    {
      title: 'Junior Fullstack Developer',
      place: 'Plantasjen',
      period: 'From January 2027',
      note: 'E-commerce, from browsing to a fast checkout',
      status: 'next',
    },
  ] satisfies TimelineStop[],
  skills: [
    {
      group: 'Frontend',
      items: [
        'React',
        'TypeScript',
        'Next.js',
        'Tailwind CSS',
        'TanStack Query',
        'Accessibility',
      ],
    },
    {
      group: 'Backend and data',
      items: ['Supabase and Postgres', 'Sanity CMS', 'REST APIs'],
    },
    {
      group: 'Testing and tooling',
      items: ['Vitest', 'Playwright', 'GitHub Actions'],
    },
  ],
  githubUrl: 'https://github.com/mamf92',
  cvUrl: '/assets/cv/Martin_Fischer_CV.pdf',
};
