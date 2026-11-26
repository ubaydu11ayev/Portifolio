export interface JourneyMilestone {
  id: string;
  stage: 'Learning' | 'Building' | 'Experimenting' | 'Creating' | 'Growing';
  stageUz: string;
  title: string;
  titleUz: string;
  year: string;
  description: string;
  descriptionUz: string;
  highlights: string[];
  highlightsUz: string[];
  iconName: string;
}

export const journeyData: JourneyMilestone[] = [
  {
    id: "journey-1",
    stage: "Learning",
    stageUz: "O'rganish",
    title: "Foundation & First Lines of Code",
    titleUz: "Poydevor va Ilk Kod Satrlari",
    year: "2022",
    description: "Began deep dive into computer science basics, mastering semantic HTML5, modern CSS layouts, and JavaScript fundamental mechanics.",
    descriptionUz: "Kompaniya fanlari asoslarini o'rganish, HTML5, CSS3 layoutlar va JavaScript mexanikasini chuqur egallash.",
    highlights: ["Built 15+ mini DOM web projects", "Mastered CSS Grid & Flexbox layouts", "Studied algorithms & data structures"],
    highlightsUz: ["15+ ta mini DOM veb-loyiha qurildi", "CSS Grid & Flexbox maketlari egallandi", "Algoritmlar va ma'lumotlar tuzilmasi o'rganildi"],
    iconName: "BookOpen"
  },
  {
    id: "journey-2",
    stage: "Building",
    stageUz: "Yaratish",
    title: "React & TypeScript Architecture",
    titleUz: "React va TypeScript Arxitekturasi",
    year: "2023",
    description: "Scaled up to component-driven development with React 18, strict TypeScript, state management patterns, and REST API consumption.",
    descriptionUz: "React 18, qat'iy TypeScript, holat boshqaruvi va REST API integratsiyasiga o'tish.",
    highlights: ["Created full-stack single-page apps", "Implemented responsive dark/light UIs", "Adopted strict TypeScript typing"],
    highlightsUz: ["Keng qamrovli single-page ilovalar yaratildi", "Moslashuvchan to'q/yorug' rejimlar qilindi", "Qat'iy TypeScript tiplashtirildi"],
    iconName: "Cpu"
  },
  {
    id: "journey-3",
    stage: "Experimenting",
    stageUz: "Tajriba",
    title: "AI Integration & Generative Workflows",
    titleUz: "Sun'iy Intellekt va AI Workflows",
    year: "2024",
    description: "Explored artificial intelligence tools, prompt engineering, streaming API responses, and embedding smart assistance inside modern web applications.",
    descriptionUz: "AI vositalari, prompt injeneriyasi va striming javoblarini veb-ilovalarga qo'shish.",
    highlights: ["Built AI Study Hub & custom tools", "Integrated OpenAI & Claude API endpoints", "Automated developer productivity workflows"],
    highlightsUz: ["AI Study Hub va maxsus vositalar yaratildi", "OpenAI va Claude API integratsiyalari qilindi", "Dasturchilik unumdorligi avtomatlashtirildi"],
    iconName: "BrainCircuit"
  },
  {
    id: "journey-4",
    stage: "Creating",
    stageUz: "Mukammallik",
    title: "Awwwards-Grade UI Engineering",
    titleUz: "Awwwards-Darajasidagi UI Injiniring",
    year: "2025",
    description: "Focused on micro-interactions, smooth scrolling with Lenis, complex Framer Motion transitions, Web Audio feedback, and accessibility compliance.",
    descriptionUz: "Mikro-interaktivlik, Lenis smooth scroll, Framer Motion va Web Audio effektlariga e'tibor qaratildi.",
    highlights: ["Achieved 99+ Lighthouse performance scores", "Implemented custom custom-cursor systems", "Crafted bespoke Obsidian & Gold aesthetic"],
    highlightsUz: ["99+ Lighthouse unumdorlik baholariga erishildi", "Interaktiv kursor tizimi yaratildi", "Obsidian & Gold estetikasi barpo etildi"],
    iconName: "Sparkles"
  },
  {
    id: "journey-5",
    stage: "Growing",
    stageUz: "O'sish",
    title: "Global Collaboration & Next Horizon",
    titleUz: "Xalqaro Hamkorlik va Yangi Ufqlar",
    year: "Present",
    description: "Actively contributing to open source, building digital products, expanding AI capabilities, and open to high-impact international opportunities.",
    descriptionUz: "Ochiq kodli loyihalar, raqamli mahsulotlar va yuqori ta'sirli xalqaro imkoniyatlarga tayyorlik.",
    highlights: ["Developing production-ready web apps", "Continuous learning in WebGL & AI agents", "Ready for new professional challenges"],
    highlightsUz: ["Ishlab chiqarishga tayyor veb-ilovalar yaratilmoqda", "WebGL va AI agentlar doimiy o'rganilmoqda", "Yangi professional chorlovlarga tayyor"],
    iconName: "Rocket"
  }
];
