export interface SiteConfig {
  name: string;
  role: string;
  tagline: string;
  bioShort: string;
  location: string;
  timezone: string;
  phone: string;
  phoneRaw: string;
  email: string;
  github: {
    username: string; // Used by GitHub Section API fetch
    url: string;
  };
  socials: {
    telegram: { handle: string; url: string };
    instagram: { handle: string; url: string };
    github: { handle: string; url: string };
  };
  cvUrl: string; // Public CV path
}

export const siteConfig: SiteConfig = {
  name: "Nodirjon Ubaydullayev",
  role: "Frontend Developer & AI Enthusiast",
  tagline: "Building digital experiences with code, creativity and AI.",
  bioShort: "I am a passionate Frontend Developer and AI Enthusiast based in Tashkent, Uzbekistan. Specializing in modern web applications, high-performance user interfaces, and generative AI integrations.",
  location: "Tashkent, Uzbekistan",
  timezone: "Asia/Tashkent (UTC+5)",
  phone: "+998 77 342 69 01",
  phoneRaw: "+998773426901",
  email: "nodir.dev.uz@gmail.com",
  github: {
    username: "ubaydu11ayev",
    url: "https://github.com/ubaydu11ayev",
  },
  socials: {
    telegram: {
      handle: "@_ubaydu11ayeev_",
      url: "https://t.me/_ubaydu11ayeev_",
    },
    instagram: {
      handle: "@_ubaydulayeev_",
      url: "https://instagram.com/_ubaydulayeev_",
    },
    github: {
      handle: "ubaydu11ayev",
      url: "https://github.com/ubaydu11ayev",
    }
  },
  cvUrl: "/Nodir-CV.pdf",
};
