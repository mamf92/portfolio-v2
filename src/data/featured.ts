export const about = {
  heading: 'Hi, I’m Martin Fischer',
  /** A short "what I am up to" line under the intro. Keep it fresh. */
  now: 'Getting ready for e-commerce at Plantasjen, and writing my first weekly UX post.',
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
  email: 'mamfischer92@gmail.com',
};

export type Role = {
  company: string;
  title: string;
  period: string;
  description: string;
};

export const experienceSection = {
  title: 'Experience',
  roles: [
    {
      company: 'Plantasjen',
      title: 'Junior Fullstack Developer',
      period: 'From January 2027',
      description:
        'Joining Plantasjen to work on their e-commerce, on both the frontend and the backend. I am really looking forward to working closer to the whole customer journey, from browsing the products to a fast and smooth checkout.',
    },
    {
      company: 'DNB',
      title: 'Junior Frontend Developer',
      period: 'September 2026 to now',
      description:
        'After the summer I stayed on as a junior frontend developer and kept building on the company credit hub. Working in a big organisation with a strong team around me has been a great place to grow.',
    },
    {
      company: 'DNB',
      title: 'Summer Intern, Frontend',
      period: 'June to August 2026',
      description:
        'Developed a company credit hub solution as a summer intern. The experience showed me how my skills had set me up for a smooth onboarding process, and I learnt a lot in a short time.',
    },
  ] satisfies Role[],
  paragraphs: [
    'After years as a teacher I followed my long-standing interest in technology and studied frontend development at Noroff. Teaching gave me strong communication skills and a user-focused mindset, and I bring both to every team I join. I like clean, accessible code that is easy to maintain, and I am always learning something new.',
    'On the side I keep building my own projects. Lately that also means exploring how far AI agents can take a project when I act as the product owner: writing the issues, making the calls, and reviewing every pull request before it lands.',
  ],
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
      items: [
        'Supabase and Postgres',
        'Row Level Security',
        'Sanity CMS',
        'REST APIs',
      ],
    },
    {
      group: 'Testing and tooling',
      items: [
        'Vitest',
        'Playwright',
        'GitHub Actions',
        'Vite',
        'Working with AI agents',
      ],
    },
  ],
  githubUrl: 'https://github.com/mamf92',
  cvUrl: '/assets/cv/martin-fischer-cv.pdf',
};
