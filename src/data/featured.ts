export const about = {
  heading: 'Hi, I’m Martin Fischer',
  description:
    'I’m a frontend developer based in Norway but open to explore the world. I started at DNB as a summer intern, stayed on as a junior frontend developer, and in January I start as a junior fullstack developer at Plantasjen, working on their e-commerce. I have studied at Noroff and worked hard on my own projects to transition from a background in teaching to the exciting world of development. I bring strong communication skills, a user-focused mindset, and a passion for clean, accessible code.',
};

export const passionProject = {
  title: 'ESC Party',
  description:
    'A TypeScript + React quiz platform centered on Eurovision, featuring multiplayer and single-player modes. Built with Firebase/Firestore to enable real-time interactivity and designed for iterative development with evolving features. Future development will add in-progress components such as custom quiz creation, live scoring, and artist discovery.',
  techStack: ['React', 'TypeScript', 'Firebase', 'Tailwind CSS'],
  liveUrl: 'https://mamf92.github.io/escparty/',
  repoUrl: 'https://github.com/mamf92/escparty',
  imageUrl: '/assets/images/escparty.webp',
  imageAlt:
    'ESC Party app interface displaying quiz options and navigation controls.',
};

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
    'After years in the classroom, I decided to pursue my long-standing interest in technology. Today, I enjoy building responsive, inclusive, and maintainable web interfaces and I am constantly learning to improve my skills and broaden my toolset.',
    'With my background in education, I bring strong communication skills and a user-focused mindset to my work. I have a passion for contributing to my work environment which I know has value in any team. Being structured and organized, I strive to write clean, accessible code that is easy to maintain and scale. I am always eager to learn new technologies and improve my skills, and I am excited about the opportunity to work with a team that shares my passion for creating great user experiences.',
    'On the side I keep building my own projects. Lately that also means exploring how far AI agents can take a project when I act as the product owner: writing the issues, making the calls, and reviewing every pull request before it lands.',
  ],
  githubUrl: 'https://github.com/mamf92',
  cvUrl: '/assets/cv/martin-fischer-cv.pdf',
};
