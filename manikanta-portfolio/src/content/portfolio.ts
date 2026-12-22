/**
 * Everything the portfolio says lives in this file.
 * A value of `null` is a detail that has not been added yet: the site shows it
 * as a clearly marked "add this" chip instead of inventing something.
 */

export const profile = {
  name: "E. Manikanta",
  firstName: "Manikanta",
  greeting: "Hi, I'm Manikanta 👋",
  tagline: "Building Intelligent Solutions Through Code.",
  titles: [
    "Aspiring Software Engineer",
    "AI Enthusiast",
    "Full Stack Developer",
    "Problem Solver",
  ],
  intro:
    "I'm a second-year B.Tech Computer Science and Machine Learning student at NSRIT Engineering College. I enjoy turning ideas into working software, and I'm especially drawn to AI and technology that makes healthcare easier to reach.",
  portraitUrl: "/manikanta-portrait.jpeg",
  location: "Andhra Pradesh, India",
  /** Link to the resume file. `null` keeps the download button switched off. */
  resumeUrl: "/E_Manikanta_Resume.pdf" as string | null,
  email: null as string | null,
  github: null as string | null,
  linkedin: null as string | null,
};

export const about = {
  paragraphs: [
    "I'm a passionate engineering student who likes to understand how things work and then build them. Software development is where I spend most of my time, from programming fundamentals to complete web applications.",
    "I'm curious about artificial intelligence and how it can be applied to healthcare technology. Most of my projects start from a real-world problem: finding a hospital, reaching a blood donor, staying safe on the road.",
  ],
  interests: [
    { title: "Software Development", text: "Writing clean, readable code and shipping working projects." },
    { title: "Artificial Intelligence", text: "Learning how machines learn, and where that helps people." },
    { title: "Healthcare Technology", text: "Building tools that make care easier to find and reach." },
    { title: "Real-World Problems", text: "Starting from an everyday need and working towards a solution." },
  ],
};

export type SkillGroup = "Languages" | "Web" | "Tools & Cloud";

export const skills: { name: string; mark: string; group: SkillGroup }[] = [
  { name: "Java", mark: "Jv", group: "Languages" },
  { name: "Python", mark: "Py", group: "Languages" },
  { name: "C", mark: "C", group: "Languages" },
  { name: "SQL", mark: "SQL", group: "Languages" },
  { name: "HTML", mark: "</>", group: "Web" },
  { name: "CSS", mark: "{ }", group: "Web" },
  { name: "JavaScript", mark: "JS", group: "Web" },
  { name: "Flask", mark: "Fl", group: "Web" },
  { name: "Git", mark: "Git", group: "Tools & Cloud" },
  { name: "GitHub", mark: "GH", group: "Tools & Cloud" },
  { name: "AWS Basics", mark: "AWS", group: "Tools & Cloud" },
];

export const internship = {
  role: "AIML Intern",
  company: "Elevate Labs",
  period: null as string | null,
  summary:
    "An Artificial Intelligence and Machine Learning internship focused on data cleaning and data maintenance.",
  focus: ["Data cleaning", "Data maintenance"],
};

export const projectFilters = [
  { id: "all", label: "All" },
  { id: "healthcare", label: "Healthcare" },
  { id: "safety", label: "Road Safety" },
  { id: "making", label: "3D" },
] as const;

export type ProjectFilterId = (typeof projectFilters)[number]["id"];
export type ProjectIcon = "hospital" | "blood" | "speed" | "print";

export type Project = {
  title: string;
  icon: ProjectIcon;
  category: Exclude<ProjectFilterId, "all">;
  status: string | null;
  description: string | null;
  technologies: string[] | null;
  github: string | null;
  demo: string | null;
};

export const projects: Project[] = [
  {
    title: "Smart Hospital Finder",
    icon: "hospital",
    category: "healthcare",
    status: "Prototype",
    description:
      "A prototype for helping users discover hospital information, built while learning web application and database integration.",
    technologies: ["Flask", "SQLite", "SQLAlchemy"],
    github: null,
    demo: null,
  },
  {
    title: "Blood Donation Portal",
    icon: "blood",
    category: "healthcare",
    status: "Academic project",
    description:
      "A web application concept designed to support blood donor information and connect people who need donations with potential donors.",
    technologies: ["Python", "Flask", "SQLite"],
    github: null,
    demo: null,
  },
  {
    title: "Smart Speed Guardian",
    icon: "speed",
    category: "safety",
    status: "Prototype",
    description:
      "A learning prototype exploring a web interface for a bike-speed monitoring and road-safety concept.",
    technologies: ["Python", "Flask", "HTML/CSS"],
    github: null,
    demo: null,
  },
  {
    title: "PrintCraft 3D",
    icon: "print",
    category: "making",
    status: null,
    description: null,
    technologies: null,
    github: null,
    demo: null,
  },
];

/** Returns the projects a filter shows; an unknown filter shows everything. */
export function filterProjects(list: Project[], filter: string | undefined): Project[] {
  const known = projectFilters.some((f) => f.id === filter && f.id !== "all");
  return known ? list.filter((p) => p.category === filter) : list;
}

export const education = {
  degree: "B.Tech in Computer Science and Machine Learning (CSM)",
  school: "NSRIT Engineering College",
  status: "2nd year · In progress",
  period: null as string | null,
};

export const achievements: { title: string; hint: string; items: string[] }[] = [
  { title: "Academic Performance", hint: "Add your CGPA or semester results", items: [] },
  { title: "Coding Achievements", hint: "Add coding profiles, contests or milestones", items: [] },
  { title: "Certifications", hint: "Add certificates you have earned", items: [] },
  { title: "Hackathons", hint: "Add hackathons you have taken part in", items: [] },
];

export const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Internship" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
] as const;
