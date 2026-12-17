const FRONTEND_TECH = [
  { name: "TypeScript", highlight: true },
  { name: "JavaScript", highlight: false },
  { name: "HTML5 & CSS3", highlight: false },
  { name: "Tailwind CSS", highlight: true },
];

const BACKEND_TECH = [
  { name: "Node.js", highlight: true },
  { name: "Python", highlight: true },
  { name: "APIs & Databases", highlight: false },
  { name: "Git & GitHub", highlight: false },
];

export const technologies = [
  { id: "frontend", category: "Frontend & Web", items: FRONTEND_TECH },
  { id: "backend", category: "Backend, Languages & Tools", items: BACKEND_TECH },
];
