export const profile = {
  name: "Mahdi Mousavi",
  email: "MahdiMousavi40@gmail.com",
  github: "https://github.com/arayina",
  githubHandle: "github.com/arayina",
  resumeUrl: "/resume/Arayina.pdf",
  resumeDocxUrl: "/resume/Arayina.docx",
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
