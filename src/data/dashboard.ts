export interface DashboardData {
  status: {
    label: string;
    labelUz: string;
    available: boolean;
  };
  focus: string;
  focusUz: string;
  learning: string;
  learningUz: string;
  building: string;
  buildingUz: string;
  location: string;
  locationUz: string;
  timezone: string;
  responseTime: string;
  responseTimeUz: string;
  coffeeLevel: string;
  systemHealth: string;
}

export const dashboardData: DashboardData = {
  status: {
    label: "Available for Projects",
    labelUz: "Loyihalar uchun ochiqman",
    available: true,
  },
  focus: "Frontend Architecture & UI Engineering",
  focusUz: "Frontend Arxitekturasi va UI Injiniring",
  learning: "Generative AI Agents & WebGL",
  learningUz: "Generativ AI Agentlar va WebGL",
  building: "Next-Gen Web Applications & Portfolios",
  buildingUz: "Yangi Avlod Veb-Ilovalari va Portfoliolar",
  location: "Tashkent, Uzbekistan 🇺🇿",
  locationUz: "Toshkent, O'zbekiston 🇺🇿",
  timezone: "UTC+5 (Asia/Tashkent)",
  responseTime: "< 4 Hours",
  responseTimeUz: "< 4 Soat",
  coffeeLevel: "98% Fueled",
  systemHealth: "100% Operational",
};
