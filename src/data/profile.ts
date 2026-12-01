export const profile = {
  name: "Mahdi Mousavi",
  email: "MahdiMousavi40@gmail.com",
  github: "https://github.com/mistrs2p",
  githubHandle: "github.com/mistrs2p",
  resumeUrl: "/resume/Mahdi-Mousavi-Resume.pdf",
  heroImage: "/projects/hero/arayina-hero.png",
  yearsExperience: "12+",
} as const;

export const navLinks = [
  { key: "about", to: "/about" },
  { key: "experience", to: "/experience" },
  { key: "projects", to: "/projects" },
  { key: "resume", to: "/resume" },
  { key: "contact", to: "/contact" },
] as const;
