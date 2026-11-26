export interface Skill {
  id: string;
  name: string;
  category: 'Frontend' | 'Languages' | 'AI & Tools' | 'Core Web';
  categoryUz: string;
  percentage: number;
  description: string;
  descriptionUz: string;
  iconName: string;
}

export const skillsData: Skill[] = [
  {
    id: "skill-html",
    name: "HTML5 / Semantic Web",
    category: "Core Web",
    categoryUz: "Asosiy Veb",
    percentage: 95,
    description: "Accessible document structure, ARIA standards, W3C validation, and SEO best practices.",
    descriptionUz: "Tushunarli hujjat arxitekturasi, ARIA standartlari, W3C va SEO qoidalari.",
    iconName: "Code2"
  },
  {
    id: "skill-css",
    name: "CSS3 / Modern Styling",
    category: "Core Web",
    categoryUz: "Asosiy Veb",
    percentage: 90,
    description: "Vanilla CSS, CSS Grid/Flexbox, Custom Properties, keyframe animations, and container queries.",
    descriptionUz: "Sof CSS, CSS Grid/Flexbox, maxsus xossalar va keyframe animatsiyalari.",
    iconName: "Palette"
  },
  {
    id: "skill-js",
    name: "JavaScript (ES6+)",
    category: "Languages",
    categoryUz: "Dasturlash Tillari",
    percentage: 90,
    description: "Async/await patterns, DOM manipulation, ES Modules, event loop mechanics, and performance optimization.",
    descriptionUz: "Async/await patternlar, DOM bilan ishlash, ES Modullar va tezkorlikni oshirish.",
    iconName: "FileCode"
  },
  {
    id: "skill-react",
    name: "React 18 / Ecosystem",
    category: "Frontend",
    categoryUz: "Frontend",
    percentage: 85,
    description: "Custom hooks, state management, memoization, fiber architecture, and server/client components.",
    descriptionUz: "Maxsus hooklar, holat boshqaruvi, memoizatsiya va optimallashgan komponentlar.",
    iconName: "Atom"
  },
  {
    id: "skill-ts",
    name: "TypeScript",
    category: "Languages",
    categoryUz: "Dasturlash Tillari",
    percentage: 80,
    description: "Strict typing, generics, complex interfaces, utility types, and seamless IDE inference.",
    descriptionUz: "Qat'iy tiplashtirish, genericlar, interfeyslar va IDE qo'llab-quvvatlashi.",
    iconName: "ShieldCheck"
  },
  {
    id: "skill-ai",
    name: "AI & LLM Integration",
    category: "AI & Tools",
    categoryUz: "AI va Asboblar",
    percentage: 85,
    description: "Prompt engineering, OpenAI/Claude API workflows, vector databases, and AI coding workflows.",
    descriptionUz: "Prompt injeneriyasi, OpenAI/Claude API va neyron tarmoq vositalari.",
    iconName: "Sparkles"
  },
  {
    id: "skill-next",
    name: "Next.js / Vite",
    category: "Frontend",
    categoryUz: "Frontend",
    percentage: 80,
    description: "SSR, SSG, routing strategies, Vite plugin ecosystem, fast HMR, and efficient bundlers.",
    descriptionUz: "SSR, SSG, marshrutlash, Vite plaginlari va tezkor HMR muhiti.",
    iconName: "Zap"
  },
  {
    id: "skill-git",
    name: "Git & Version Control",
    category: "AI & Tools",
    categoryUz: "AI va Asboblar",
    percentage: 88,
    description: "Branching strategies, interactive rebase, pull request code reviews, and CI/CD basics.",
    descriptionUz: "Branching arxitekturasi, pull requestlar tekshiruvi va CI/CD asoslari.",
    iconName: "GitBranch"
  }
];
