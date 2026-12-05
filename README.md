# Martin Fischer, frontend developer portfolio

![Portfolio Banner](https://github.com/mamf92/portfolio-v2/blob/main/public/assets/images/portfolio-banner.png?raw=true)

My portfolio at [mamf.no](https://mamf.no/). It shows my experience at DNB and Plantasjen, a featured project (Stavanger Board Game Club), my other projects, and two sections I update along the way: **Writing**, where I explore UX topics like A/B testing, retention and checkout speed, and the **UI lab**, with small experiments in 3D, animation and effects.

It started as my Portfolio 2 course assignment at Noroff and has grown since.

---

## ✍️ Writing and UI lab

Posts and experiments are Markdown files:

- `src/content/writing/*.md` is served at `/writing/<file name>`
- `src/content/lab/*.md` is served at `/lab/<file name>`

Copy the `_template.md` in each folder to start. Each file has a short front matter block (`title`, `date`, `summary`, `tags`, and `demoUrl` and `repoUrl` for lab entries). Files with `draft: true` show while running `npm run dev`, but never on the live site.

---

## ⚙️ Built With

**Frontend:**

- [React 19](https://react.dev/) ![React](https://img.shields.io/badge/React-61DAFB?style=flat&logo=react&logoColor=white)
- [TypeScript](https://www.typescriptlang.org/) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)
- [Tailwind CSS v4](https://tailwindcss.com/) ![TailwindCSS](https://img.shields.io/badge/TailwindCSS-06B6D4?style=flat&logo=tailwindcss&logoColor=white)
- [Vite](https://vitejs.dev/) ![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite&logoColor=white)

**Icons:**

- [Lucide React](https://lucide.dev/)
- [React Icons](https://react-icons.github.io/react-icons/)

**Tooling:**

- [ESLint](https://eslint.org/) + [Prettier](https://prettier.io/): linting and formatting
- [Husky](https://typicode.github.io/husky/): pre-commit hooks via lint-staged
- [Vitest](https://vitest.dev/) + [Testing Library](https://testing-library.com/): unit tests
- [Playwright](https://playwright.dev/): end-to-end tests

---

## 🌐 Live Demo

👉 [https://mamf.no/](https://mamf.no/)

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm (bundled with Node.js)

### Installing

1. Clone the repository:

```bash
git clone https://github.com/mamf92/portfolio-v2.git
cd portfolio-v2
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

---

### Scripts

| Command               | Description                          |
| --------------------- | ------------------------------------ |
| `npm run dev`         | Start the local development server   |
| `npm run build`       | Type-check and build for production  |
| `npm run preview`     | Preview the production build locally |
| `npm run lint`        | Run ESLint across the project        |
| `npm test`            | Run the Vitest unit tests once       |
| `npm run test:watch`  | Run the unit tests in watch mode     |
| `npm run test:e2e`    | Build, then run the Playwright tests |
| `npm run test:e2e:ui` | Open the Playwright UI               |

---

### Testing

**Unit tests ([Vitest](https://vitest.dev/) + Testing Library)** live next to the code as `*.test.ts(x)`:

- `src/data/*.test.ts` check the content: unique, URL-safe project ids, valid https links, that every image and the CV exist in `public/`, alt text, and no em dashes in the copy.
- Component tests cover the project cards, the project details page (including "not found"), the side navigation, and the routes.

**End-to-end tests ([Playwright](https://playwright.dev/))** live in `e2e/` and run against the production build (`vite preview`) on a desktop and a mobile viewport. They cover every section and project card, the side navigation and its highlight, the footer links, every project details page from a card and from a direct link, the not found page, images, the CV download, external links, and sideways scrolling. Requests to other sites are blocked, and any console error fails the test.

The first time, install the browser with `npx playwright install chromium`.

CI runs lint, unit tests, the type check and build, and the Playwright tests on every pull request, and the deploy to GitHub Pages only runs when they pass.

---

### Code Quality

This project enforces code quality automatically on every commit via [Husky](https://typicode.github.io/husky/) pre-commit hooks. Staged files are run through ESLint and Prettier before the commit goes through, so there is no manual formatting step.

To run them manually:

```bash
npm run lint            # ESLint
npx prettier --write .  # Prettier
```

---

## 🧠 Projects

The projects on the site live in `src/data/projects.ts`, and the featured one is set by `featuredProjectId` in `src/data/featured.ts`.

- [Stavanger Board Game Club](https://mamf92.github.io/sbsk-website/redesign/): a real club website with Sanity and Supabase
- [Nisseoppdrag](https://nisseoppdrag.no): a Christmas game for the workplace
- [CodeType](https://codetypingpractice.netlify.app): typing practice for developers
- [Scretcher Online Shop](https://skretcher.netlify.app/): Noroff JavaScript Frameworks
- [The Wexford Gallery](https://mamf92.github.io/wexfordgallery/): Noroff Semester Project 2

---

## 👤 Contact

- [LinkedIn: Martin Fischer](https://www.linkedin.com/in/mamf92/)
- [GitHub: @mamf92](https://github.com/mamf92)

---

## 🙏 Acknowledgments

- Noroff Front-End Development Faculty
- Feedback from teachers and peers

---

## 📄 License

This project was created as a course assignment at Noroff and is not licensed for redistribution.
