const FRONTEND_TECH = [
  { name: "React", highlight: true },
  { name: "TypeScript", highlight: true },
  { name: "JavaScript", highlight: false },
  { name: "HTML & CSS", highlight: false },
  { name: "Tailwind CSS", highlight: false },
  { name: "Vite", highlight: false },
];

const BACKEND_TECH = [
  { name: "Python", highlight: true },
  { name: "FastAPI", highlight: true },
  { name: "PostgreSQL", highlight: false },
  { name: "SQLAlchemy", highlight: false },
  { name: "Docker", highlight: false },
  { name: "Git & GitHub", highlight: false },
];

export const technologies = [
  { id: "frontend", category: "Frontend & Web", items: FRONTEND_TECH },
  { id: "backend", category: "Backend & Tools", items: BACKEND_TECH },
];
