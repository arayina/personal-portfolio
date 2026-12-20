export type SkillGroupKey = "frontend" | "backend" | "data" | "devops" | "ai";

export interface SkillGroup {
  key: SkillGroupKey;
  accent: string;
  skills: readonly string[];
}

export const skillGroups: readonly SkillGroup[] = [
  {
    key: "frontend",
    accent: "text-brand bg-brand/10 border-brand/20",
    skills: [
      "React",
      "Next.js",
      "Vue.js",
      "Vite",
      "Tauri",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Mantine",
      "AG Grid",
    ],
  },
  {
    key: "backend",
    accent: "text-violet-600 dark:text-violet-400 bg-violet-500/10 border-violet-500/20",
    skills: [
      "Node.js",
      "NestJS",
      "Express.js",
      "FastAPI",
      "REST APIs",
      "Socket.IO",
    ],
  },
  {
    key: "data",
    accent: "text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    skills: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "SQLite",
      "Prisma",
      "TypeORM",
      "SQLAlchemy",
      "Repository Pattern",
      "Modular Architecture",
      "SOLID",
    ],
  },
  {
    key: "devops",
    accent: "text-amber-600 dark:text-amber-400 bg-amber-500/10 border-amber-500/20",
    skills: [
      "Docker",
      "Docker Compose",
      "Linux",
      "Nginx",
      "IIS",
      "GitHub Actions",
      "Git",
      "GitHub",
      "Playwright",
      "Postman",
      "Swagger / OpenAPI",
    ],
  },
  {
    key: "ai",
    accent: "text-cyan-600 dark:text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
    skills: [
      "LLM APIs",
      "RAG",
      "Embeddings",
      "Vector Search",
      "AI Integration",
      "AI-assisted Development",
    ],
  },
] as const;

export const coreTechStack = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "NestJS",
  "FastAPI",
  "PostgreSQL",
  "Docker",
  "AI / LLM",
] as const;
