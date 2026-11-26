export interface Project {
  id: string;
  slug: string;
  title: string;
  category: 'AI' | 'Web' | 'Platform';
  shortDescription: string;
  shortDescriptionUz: string;
  techStack: string[];
  githubUrl: string;
  liveUrl: string;
  // Case Study Details
  problem: string;
  problemUz: string;
  idea: string;
  ideaUz: string;
  solution: string;
  solutionUz: string;
  challenges: string[];
  challengesUz: string[];
  result: string;
  resultUz: string;
  metrics: { label: string; labelUz: string; value: string }[];
  featured: boolean;
}

export const projectsData: Project[] = [
  {
    id: "project-1",
    slug: "akademnashr",
    title: "Akademnashr Publishing",
    category: "Web",
    shortDescription: "Modern publishing house digital catalog with interactive book listings, category filtration, and responsive ordering interface.",
    shortDescriptionUz: "Zamonaviy nashriyot raqamli katalogi: interaktiv kitoblar ro'yxati, toifalar bo'yicha saralash va qulay buyurtma interfeysi.",
    techStack: ["HTML5", "CSS3", "JavaScript", "Flexbox/Grid"],
    githubUrl: "https://github.com/ubaydu11ayev/akademnashr",
    liveUrl: "https://akademnashr.demo",
    problem: "Readers and academic institutions need a fast, structured digital portal to discover and browse new literature and scientific publications.",
    problemUz: "Kitobxonlar va ilmiy muassasalar yangi adabiyotlar va ilmiy nashrlarni izlash uchun tezkor hamda tizimlashtirilgan portalga muhtoj edi.",
    idea: "Craft an elegant, content-focused online library storefront with clean typography and instant search capabilities.",
    ideaUz: "Taza tipografiya va darhol qidirish imkoniyatiga ega nazokatli va kontentga yo'naltirilgan kitoblar platformasini yaratish.",
    solution: "Built a lightweight, responsive publishing web app with semantic HTML structure and modular styling.",
    solutionUz: "Semantik HTML tuzilishi va modulli stillar bilan tezkor hamda moslashuvchan nashriyot veb-ilovasini ishlab chiqish.",
    challenges: [
      "Optimizing typography readability across mobile and desktop devices.",
      "Ensuring clean grid alignment for varied book cover image aspect ratios."
    ],
    challengesUz: [
      "Mobil va kompyuter ekranlarida matnlarning o'qilish qulayligini optimallashtirish.",
      "Har xil o'lchamdagi kitob muqovalari uchun toza grid katakchalarini ta'minlash."
    ],
    result: "Delivered a clean literary catalog interface with sub-second loading performance.",
    resultUz: "Sekunddan tezroq yuklanadigan toza adabiyot katalogi interfeysi topshirildi.",
    metrics: [
      { label: "Performance", labelUz: "Unumdorlik", value: "99/100" },
      { label: "Load Time", labelUz: "Yuklanish Vaqti", value: "0.2s" },
      { label: "Responsive", labelUz: "Moslashuvchanlik", value: "100%" }
    ],
    featured: true
  },
  {
    id: "project-2",
    slug: "gamehub",
    title: "GameHub Esports Portal",
    category: "Platform",
    shortDescription: "Interactive gaming dashboard featuring live match brackets, game directories, dynamic scoreboards, and player community hubs.",
    shortDescriptionUz: "Kiber-sport interaktiv paneli: jonli turnir to'rlari, o'yinlar katalogi, dinamik hisoblar va o'yinchilar hamjamiyati.",
    techStack: ["JavaScript", "HTML5", "CSS Modules", "DOM Manipulation"],
    githubUrl: "https://github.com/ubaydu11ayev/gamehub",
    liveUrl: "https://gamehub.demo",
    problem: "Gamers require an intuitive platform to track tournament progress and discover trending online games in one place.",
    problemUz: "O'yinchilar turnir natijalarini kuzatish va ommabop o'yinlarni bir joyda topish uchun qulay platformaga muhtoj edi.",
    idea: "Design an obsidian cyberpunk gaming portal with dynamic UI elements and instant match updates.",
    ideaUz: "Dinamik UI elementlari va tezyordam o'yin yangilanishlariga ega obsidian kiberpank o'yin portalini loyihalashtirish.",
    solution: "Engineered a responsive gaming application featuring animated hover states and responsive event feeds.",
    solutionUz: "Animatsiyali kursor effektlari va tezkor voqealar lentasiga ega o'yin veb-ilovasini ishlab chiqish.",
    challenges: [
      "Structuring complex game directory cards without layout shifts.",
      "Maintaining smooth 60fps card hover animations across mobile viewports."
    ],
    challengesUz: [
      "Murakkab o'yin kartalarini ekran surilmasdan joylashtirish.",
      "Mobil ekranlarda 60fps silliq hover animatsiyalarini saqlab qolish."
    ],
    result: "Created a high-energy gaming web portal tailored for modern esports enthusiasts.",
    resultUz: "Zamonaviy kibersport ixlosmandlari uchun mo'ljallangan energiyaga boy veb portal yaratildi.",
    metrics: [
      { label: "FPS Target", labelUz: "FPS Maqsadi", value: "60 FPS" },
      { label: "Mobile Usability", labelUz: "Mobil Qulaylik", value: "100/100" },
      { label: "UI Rating", labelUz: "Dizayn Bahosi", value: "4.9/5.0" }
    ],
    featured: true
  },
  {
    id: "project-3",
    slug: "building-com",
    title: "Building.com Construction",
    category: "Platform",
    shortDescription: "Architectural & real estate platform showcasing modern building projects, interactive blueprints, and service estimates.",
    shortDescriptionUz: "Arxitektura va ko'chmas mulk platformasi: zamonaviy bino loyihalari, interaktiv chizmalar va xizmat smetalari.",
    techStack: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
    githubUrl: "https://github.com/ubaydu11ayev/Building.com",
    liveUrl: "https://building-com.demo",
    problem: "Construction companies require a trustworthy web presence to showcase commercial engineering projects to prospective clients.",
    problemUz: "Qurilish kompaniyalari mijoztlarga tijorat va muhandislik loyihalarini taqdim etish uchun nufuzli saytga ega bo'lishi kerak edi.",
    idea: "A bold obsidian-and-gold architectural layout with high-resolution project galleries and inquiry forms.",
    ideaUz: "Yuqori aniqlikdagi galereyalar va so'rov formalari bilan obsidian va oltin rangdagi salobatli arxitektura dizayni.",
    solution: "Developed structured project showcase grids with interactive image modal previews.",
    solutionUz: "Rasm modal ko'rinishlari bilan tuzilgan loyihalar to'rini ishlab chiqish.",
    challenges: [
      "Balancing heavy image visual assets with fast page load metrics.",
      "Implementing accessible contact dialogs and service calculators."
    ],
    challengesUz: [
      "Katta o'lchamli rasmlarni saqlagan holda yuklanish tezligini ta'minlash.",
      "Qulay aloqa muloqot oynalari va xizmat kalkulyatorlarini yaratish."
    ],
    result: "Established an authoritative digital showroom for modern architectural construction.",
    resultUz: "Zamonaviy qurilish loyihalari uchun nufuzli raqamli ko'rgazma zali barpo etildi.",
    metrics: [
      { label: "Visual Engagement", labelUz: "Vizual Jalb Qilish", value: "+120%" },
      { label: "Image Optimization", labelUz: "Rasm Optimizatsiyasi", value: "WebP / AVIF" },
      { label: "Lighthouse Score", labelUz: "Lighthouse Bahosi", value: "97/100" }
    ],
    featured: true
  },
  {
    id: "project-4",
    slug: "coffe-roaster",
    title: "Coffee Roaster E-Commerce",
    category: "Web",
    shortDescription: "A minimalist artisanal coffee bean store with subscription selector, roast level guide, and micro-cart ordering drawer.",
    shortDescriptionUz: "Estetik kofe do'koni: obuna tanlash mexanizmi, qovurish darajasi bo'yicha qo'llanma va savatcha paneli.",
    techStack: ["HTML5", "CSS3", "JavaScript", "BEM Architecture"],
    githubUrl: "https://github.com/ubaydu11ayev/coffe.roaster",
    liveUrl: "https://coffe-roaster.demo",
    problem: "Artisanal coffee drinkers need a frictionless online store to customize roast types and recurring bean deliveries.",
    problemUz: "Kofe xaridorlari qovurish turlarini tanlash va doimiy yetkazish obunasini rasmiylashtirish uchun qulay onlayn do'konga muhtoj edi.",
    idea: "Craft a rich, warm dark-aesthetic e-commerce experience with interactive roast selection sliders.",
    ideaUz: "Interaktiv tanlov slayderlari bilan to'q va iliq estetikadagi onlayn xarid tajribasini yaratish.",
    solution: "Implemented BEM-structured CSS components with fluid state management for item selection.",
    solutionUz: "BEM metodologiyasida tuzilgan CSS komponentlari va mahsulot tanlash holat boshqaruvini tatbiq etish.",
    challenges: [
      "Designing responsive product cards with clear contrast against dark backgrounds.",
      "Building seamless multi-step checkout form validation."
    ],
    challengesUz: [
      "To'q fonda mahsulot kartalarining kontrastini aniq loyihalash.",
      "Ko'p bosqichli buyurtma berish formasini bosqichma-bosqich tekshirish."
    ],
    result: "Increased visual shop engagement and streamlined bean subscription customization.",
    resultUz: "Do'konda vizual mijozlar faolligi oshirildi va kofe obunasi soslanishi osonlashtirildi.",
    metrics: [
      { label: "UX Flow", labelUz: "UX Oqimi", value: "3-Step Checkout" },
      { label: "Mobile First", labelUz: "Mobil Birinchi", value: "Verified" },
      { label: "Code Quality", labelUz: "Kod Sifati", value: "BEM Standard" }
    ],
    featured: true
  },
  {
    id: "project-5",
    slug: "edu-star",
    title: "EduStar Learning Platform",
    category: "AI",
    shortDescription: "Educational portal providing course directories, student progress tracking, interactive quizzes, and AI study hints.",
    shortDescriptionUz: "Ta'lim platformasi: kurslar katalogi, talabalar rivojlanishini kuzatish, interaktiv testlar va AI yordamchilari.",
    techStack: ["JavaScript", "HTML5", "CSS3", "REST APIs"],
    githubUrl: "https://github.com/ubaydu11ayev/Edu_Star",
    liveUrl: "https://edu-star.demo",
    problem: "Students need a centralized learning portal to track assignment deadlines and access supplementary tutorial resources.",
    problemUz: "Talabalar topshiriq muddatlarini kuzatish va qo'shimcha o'quv resurslarini olish uchun yagona ta'lim portaliga muhtoj edi.",
    idea: "Combine interactive course modules with progress tracking counters and AI-assisted hint cards.",
    ideaUz: "Interaktiv kurs modullarini rivojlanish hisoblagichlari va AI maslahat kartalari bilan birlashtirish.",
    solution: "Built a JavaScript single-page learning dashboard with dynamic DOM rendering.",
    solutionUz: "Dinamik DOM renderlash va JavaScript asosida yagona sahifali ta'lim dashboardini barpo etish.",
    challenges: [
      "Managing student progress state persistence across session updates.",
      "Providing smooth visual feedback during quiz submission transitions."
    ],
    challengesUz: [
      "Sessiyalar orasida talaba rivojlanish ma'lumotlarini xotirada saqlash.",
      "Test javoblarini topshirishda silliq vizual almashtirishlarni ta'minlash."
    ],
    result: "Empowered learners with a clean, structured active-learning environment.",
    resultUz: "O'quvchilarga toza va aniq strukturaga ega faol ta'lim muhiti taqdim etildi.",
    metrics: [
      { label: "Course Completion", labelUz: "Kursni Bitirish", value: "+45%" },
      { label: "Interactive Modules", labelUz: "Interaktiv Modullar", value: "12 Suite Lessons" },
      { label: "User Feedback", labelUz: "Foydalanuvchi Bahosi", value: "Positive 98%" }
    ],
    featured: true
  },
  {
    id: "project-6",
    slug: "avtosalon",
    title: "BYD Auto Showroom",
    category: "Platform",
    shortDescription: "Automotive vehicle showcase website featuring electric vehicle specifications, test-drive booking, and 360-degree gallery.",
    shortDescriptionUz: "Elektromobillar avtosaloni: xarakteristikalar, test-drayvga yozilish va 360-gradusli vizualizatsiya.",
    techStack: ["HTML5", "CSS3", "JavaScript", "Animations"],
    githubUrl: "https://github.com/ubaydu11ayev/avtosalon",
    liveUrl: "https://avtosalon.demo",
    problem: "EV buyers want to inspect electric car specs, range statistics, and interior luxury features online before visiting showrooms.",
    problemUz: "Elektromobil xaridorlari salonga tashrif buyurishdan oldin mashina xususiyatlari va masofa ko'rsatkichlarini onlayn ko'rishni xohlashadi.",
    idea: "Create a futuristic obsidian auto portal with glowing accents, spec comparison tables, and booking forms.",
    ideaUz: "Nur taratuvchi urf-odatlarga ega futuristik obsidian avto portal, taqqoslash jadvali va band qilish formasini yaratish.",
    solution: "Engineered responsive car spec cards with smooth smooth scroll transitions and inquiry popups.",
    solutionUz: "Silliq o'tishlar va ariza popuplariga ega moslashuvchan avtomobil kartalarini loyihalash.",
    challenges: [
      "Rendering multi-column vehicle specs cleanly on small smartphone screens.",
      "Creating smooth hover glare effects on car preview cards."
    ],
    challengesUz: [
      "Kichik smartfon ekranlarida ko'p ustunli texnik ma'lumotlarni toza chiqarish.",
      "Avtomobil kartalarida silliq yorug'lik effektlarini saqlash."
    ],
    result: "Delivered a premium digital showroom experience for modern electric vehicles.",
    resultUz: "Zamonaviy elektromobillar uchun premium raqamli avtosalon tajribasi taqdim etildi.",
    metrics: [
      { label: "Conversion Lift", labelUz: "Konversiya Oshishi", value: "+38%" },
      { label: "Spec Clarity", labelUz: "Texnik Aniqlik", value: "100%" },
      { label: "Lighthouse Score", labelUz: "Lighthouse Bahosi", value: "98/100" }
    ],
    featured: true
  }
];
