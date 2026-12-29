export type Project = {
  id: string;
  title: string;
  summary: string;
  description: string;
  techStack: string[];
  liveUrl?: string;
  repoUrl: string;
  imageUrl?: string;
  imageAlt?: string;
  features?: string[];
  context?: string;
  reflection?: string;
  /** A graded Noroff assignment, shown with a small label. */
  school?: boolean;
};

export const projects: Project[] = [
  {
    id: 'boardgameclub',
    title: 'Stavanger Board Game Club',
    summary:
      'A real client project, and a brand new design for the local board game club in Stavanger.',
    description:
      'Stavanger Brettspillklubb started as my Project Exam 2 and has kept growing ever since. The new version gives the club a bold front page that always shows the next game night, a full calendar you can add straight to your own, a member portal with digital member cards, and pages for their Board Game Masters festival. Everything is still managed by the board through Sanity.',
    techStack: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Sanity CMS',
      'Supabase',
      'Playwright',
    ],
    liveUrl: 'https://mamf92.github.io/sbsk-website/redesign/',
    repoUrl: 'https://github.com/mamf92/sbsk-website',
    imageUrl: '/assets/images/sbsk-new-preview.webp',
    imageAlt:
      'The new Stavanger Brettspillklubb front page showing the next game night on Thursday at Byhaugkafeen.',
    features: [
      'Front page built around the next game night, with the following events listed underneath',
      'Calendar with search, category filters, and an add to calendar button for Google, Apple, and Outlook',
      'Event pages with sign-up, venue details, and sponsors',
      'Member portal with invite-only sign-up, digital member cards, and QR check-in for the board',
      'Two-factor sign-in for the board portal, and Row Level Security on every table in Supabase',
      'Norwegian and English event pages, plus a dark mode',
      'CMS-driven content via Sanity, so the board can update the site without a developer',
    ],
    context:
      'The PE2 brief challenged students to work on a close to real-world assignment, and I applied to build the actual website for the club. Design, user stories, and feature priorities were shaped through interviews and ongoing feedback with the club board. After the exam I kept going, and the site has since moved to a flat, hard-edged design language in the club colours, with Sanity for content and Supabase for members, events, and check-in.',
    reflection:
      'This is where I have experimented the most with working alongside AI agents. I write the issues and act as the product owner, the agents build and open pull requests, and nothing is merged before CI is green and I have reviewed it. The end-to-end tests run the app’s real GROQ queries against fixture content, which has caught bugs that unit tests never would. The redesign is live as a preview while the board gives feedback, and the plan is to make it the main site soon.',
  },
  {
    id: 'nisseoppdrag',
    title: 'Nisseoppdrag',
    summary:
      'A Christmas game for the workplace, with five small missions every week of advent.',
    description:
      'Nisseoppdrag (Nisse Missions) is a Christmas party game for workplaces. Every Monday in advent each player gets five small missions: social, kindness, learning, collaboration, and holiday fun. Complete them to open the week’s hatches, earn points and badges, and climb the leaderboard. Players join with a one-time email code and play under a nisse name of their own choosing.',
    techStack: [
      'React',
      'TypeScript',
      'TanStack Query',
      'Tailwind CSS',
      'Supabase',
      'PWA',
    ],
    liveUrl: 'https://nisseoppdrag.no',
    repoUrl: 'https://github.com/mamf92/nisseoppdrag',
    imageUrl: '/assets/images/nisseoppdrag-preview.webp',
    imageAlt:
      'Nisseoppdrag weekly missions view with two opened hatches showing painted nisse portraits, and a list of this week’s missions.',
    features: [
      'Five weekly missions drawn from the workplace’s own catalogue, one per category',
      'One skip and one reroll per week ("Rist sekken", shake the sack)',
      'Points ledger, streak bonuses, fifteen painted badges, and a leaderboard',
      'Two themes with their own story: the dark barn and the warm farmhouse',
      'Admin office for the catalogue, season dates, invites, and roles',
      'Installable app with push notifications when the new missions are ready',
      'Every game action is validated in the database, not in the browser',
    ],
    context:
      'A side project that is just as much an experiment: how far can AI take a project? Claude plans and writes the code, ChatGPT paints the illustrations from prompt packs, and Codex reviews the pull requests, while I make the calls and review the result. The work is split into small work packages, each delivered as one pull request with green CI.',
    reflection:
      'Privacy was the rule from day one. The only personal data is the email address needed for the login code, there are no trackers or third-party scripts, and season data is deleted 90 days after the season ends. Keeping the game logic in Postgres with Row Level Security made the frontend simpler and the rules impossible to cheat. Next up is seeing how it holds up when real colleagues play it this December.',
  },
  {
    id: 'codetype',
    title: 'CodeType',
    summary:
      'Typing practice that doubles as concept rehearsal, for developers.',
    description:
      'CodeType is a typing trainer for developers. Every lesson says one thing several ways, like the same hook at four call sites, so you train your fingers and learn when the idea applies at the same time. Each lesson ends with a capstone in a small fictional codebase, and the stats track every key you miss.',
    techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Vitest'],
    liveUrl: 'https://codetypingpractice.netlify.app',
    repoUrl: 'https://github.com/mamf92/codetype',
    imageUrl: '/assets/images/codetype-preview.webp',
    imageAlt:
      'CodeType drill screen in the amber phosphor theme after typing a useState example at 122 words per minute with 100 percent accuracy.',
    features: [
      'Lessons in TypeScript, React, and Tailwind, with several variants and a capstone each',
      'Fresh "dispatch" tracks for new releases like React 19 and Tailwind v4',
      'Per-key statistics and practice built around the keys you miss the most',
      'Speed tests and a small typing game for warming up',
      'Four retro screen themes, including high contrast versions',
      'Works with Norwegian keyboards, where brackets live behind AltGr',
    ],
    context:
      'I wanted a typing trainer that used the code I actually write at work. The typing engine is pure TypeScript with no framework, compiled into a stream of cells and run through a single reducer, which makes it easy to test. All progress lives in localStorage and every number is derived from the saved sessions, so nothing can drift out of sync.',
    reflection:
      'The hardest bugs were all about the caret: where it sits when a line wraps, and how browsers break lines around it. None of them showed up in tests, only by typing in a real browser, which was a good reminder to always try things by hand. The lesson content is open under CC-BY-SA, and the next step is adding more tracks.',
  },
  {
    id: 'scretcher',
    title: 'Skretcher',
    summary:
      'A demo shop where people and browser assistants use the same storefront, with WebMCP tools and a live demo that times an assistant shopping with and without them.',
    description:
      'Skretcher started as a Noroff group project, an online store where you can browse, filter and check out. I have since continued it on my own with a responsive redesign, a revised checkout and an experiment with WebMCP. The live site registers five browser tools, so an assistant can search the catalogue, look up products and change the cart on the open page, while checkout stays a manual step. Thanks to a Chrome origin trial, supported Chrome versions get the tools without a flag. A demo on the site lets you give an assistant the same task twice, first by clicking and then with the tools, and compares the times.',
    techStack: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Zustand',
      'Zod',
      'WebMCP',
    ],
    school: true,
    liveUrl: 'https://skretcher.netlify.app/',
    repoUrl: 'https://github.com/mamf92/scretcher',
    imageUrl: '/assets/images/skretcher-preview.webp',
    imageAlt:
      'Skretcher storefront with perfume, sunglasses and headphones on the Everyday essentials banner.',
    features: [
      'Browse the catalogue and filter by price or rating',
      'Cart and latest order kept in the browser with Zustand',
      'Demo checkout with schema-first validation in Zod',
      'Five WebMCP tools: search_products, get_product, get_cart, set_cart_quantity and remove_from_cart',
      'Cart changes from an assistant can be reviewed and undone on the page',
      'A demo that times the same shopping task with and without the tools, checks the final cart and shows which route the assistant actually took',
      'Smoke tests for every page type and a separate test that calls the WebMCP tools directly',
    ],
    context:
      'I wanted a real storefront to test the ideas from my post on agent-ready storefronts. The WebMCP tools sit on top of the same Zustand cart the interface uses, so an assistant changes exactly what a customer would. The tools never expose payment or order submission, and the switch that turns them on is read at build time.',
    reflection:
      'The original store was a collaboration with another student, which taught me a lot about working as a team on controlled forms and validation. Picking it up again on my own let me try something new on a codebase I already knew. In my own test runs, the assistants that called the tools finished in 11 to 21 seconds, while the ones that clicked through the page took 35 to 49 seconds, and all of them ended up with the right cart. What mattered was not whether the tools were offered, but whether the assistant chose to use them. Next, I want to add tools for checkout and for filling in the customer details, which raises a bigger question: where should the assistant live? It could show products and options in its own chat, the shop could own the assistant as a chat at the bottom of the page with the checkout as a set of options to pick from, or the assistant could live anywhere while the cart on the page shows each change, so you can check it, give feedback or edit it yourself.',
  },
  {
    id: 'wexford-gallery',
    title: 'The Wexford Gallery',
    summary:
      'A fictive auction web page for browsing and bidding on product listings.',
    description:
      'The Wexford Gallery is a fictive auction web page where users can browse a selection of the latest product listings. Users can register and create their own profile, they can add their own listings, or bid on items. Get the full overview with a list of your listings, your bids, and purchased items. Looking for anything specific? Make a search!',
    techStack: ['TypeScript', 'Tailwind CSS', 'REST API'],
    school: true,
    liveUrl: 'https://mamf92.github.io/wexfordgallery/',
    repoUrl: 'https://github.com/mamf92/wexfordgallery',
    imageUrl: '/assets/images/wexford-preview.webp',
    imageAlt: 'The Wexford Gallery website preview.',
    features: [
      'Browse, search, and filter auction listings',
      'Credit-based bidding system with live balance tracking',
      'User registration and profile creation',
      'Create, edit, and delete your own listings',
      'Dashboard with your active bids and purchased items',
    ],
    context:
      'Built for Noroff Semester Project 2. Constrained to vanilla TypeScript with no frameworks, and integrated with a Noroff REST API for all data, authentication, and bidding logic.',
    reflection:
      'The project gave me a solid introduction to working with REST APIs and handling authentication with JavaScript. Handling form validation and updating UI state without a framework was a challenge, but also gave me the chance to push through how complex JavaScript can become with only the basics in place. The form validation user feedback is one of the highlights, and I believe the design is clean and different.',
  },
];

export function getProjectById(projectId: string | null | undefined) {
  return projects.find((project) => project.id === projectId);
}
