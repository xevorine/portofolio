export interface Tool {
  name: string;
}

export interface ToolGroup {
  category: string;
  items: string[];
}

export const toolGroups: ToolGroup[] = [
  {
    category: "Frontend & Full-Stack",
    items: ["TypeScript", "Next.js", "React", "Vue 3", "Tailwind CSS"]
  },
  {
    category: "Backend & API",
    items: ["Laravel", "PHP", "ASP.NET Core", "FastAPI", "REST API"]
  },
  {
    category: "Database & Auth",
    items: ["MySQL", "PostgreSQL", "Drizzle ORM", "Redis", "Better Auth"]
  },
  {
    category: "AI & DevOps",
    items: ["Docker", "Git/GitHub", "n8n", "WAHA", "Google Gemini"]
  }
];
