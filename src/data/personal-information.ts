import photo from "../assets/images/formal-pic.jpg";
import ghostlyGamers from "../assets/images/ghostly-gamers.webp";
import autoAider from "../assets/images/auto-aider.webp";
import gpaCalculator from "../assets/images/ustp-gpa-calculator.webp";
import lumina from "../assets/images/lumina.webp";
import yureime from "../assets/images/yureime.webp";

export const profile = {
  name: "Glenson Montellano Ansin",
  shortName: "Glenson Ansin",
  role: "Full-Stack Developer",
  photo,
  location: "Cagayan de Oro, Philippines",
  university: "University of Science and Technology of Southern Philippines",
  email: "ansin.glenson01@gmail.com",
  resume: "/Ansin_Glenson_CV.pdf",
  github: "https://github.com/GlensonAnsin",
  linkedin: "https://linkedin.com/in/glenson-ansin-8862752b3/",
  facebook: "https://www.facebook.com/glenson.ansin",
  about: [
    "I build scalable web and mobile applications. For me, coding is about turning abstract ideas into tangible, user-friendly products. I also automate workflows with Python, such as sales reporting and web scraping.",
    "I keep refining how I work so the applications I ship are robust, maintainable and up to current industry standards.",
    "Away from the keyboard I play video games, explore new films and curate playlists. That balance keeps my problem solving sharp.",
  ],
};

export const skills = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "Python", "PHP", "Java", "C++"] },
  { group: "Frontend", items: ["React", "Next.js", "Vite", "Tailwind CSS", "Electron", "Bootstrap", "HTML5", "CSS"] },
  { group: "Backend", items: ["Node.js", "Express.js", "Laravel"] },
  { group: "Mobile", items: ["React Native", "Flutter"] },
  { group: "Databases", items: ["PostgreSQL", "MySQL", "MongoDB", "SQLite"] },
  { group: "Tools and cloud", items: ["Git", "GitHub Actions", "Docker", "Google Cloud", "Firebase", "Figma", "Postman"] },
];

export interface Project {
  name: string;
  kind: string;
  description: string;
  link: string;
  linkLabel: string;
  image: string;
  width: number;
  height: number;
  /* backdrop colour taken from the product's own interface */
  stage: string;
}

export const projects: Project[] = [
  {
    name: "Auto AIDER",
    kind: "Mobile app",
    description: "A smart car diagnostic app that reads OBD-II data and helps drivers locate auto repair shops.",
    link: "https://github.com/GlensonAnsin/auto-aider-app/releases/tag/v1.0.0-beta.1",
    linkLabel: "Get the beta release",
    image: autoAider,
    width: 972,
    height: 720,
    stage: "#0b1157",
  },
  {
    name: "YureiMe",
    kind: "Web app",
    description: "An anime streaming platform.",
    link: "https://yureime.vercel.app/",
    linkLabel: "Visit the site",
    image: yureime,
    width: 1600,
    height: 765,
    stage: "#4b3a8f",
  },
  {
    name: "Ghostly Gamers",
    kind: "Website",
    description: "A website for finding games to play across various platforms.",
    link: "https://ghostlygamers.vercel.app/",
    linkLabel: "Visit the site",
    image: ghostlyGamers,
    width: 1600,
    height: 799,
    stage: "#3f6b12",
  },
  {
    name: "USTP GPA Calculator",
    kind: "Website",
    description: "A calculator that lets students of USTP work out their GPA by course.",
    link: "https://ustpgpacalculator.vercel.app/",
    linkLabel: "Visit the site",
    image: gpaCalculator,
    width: 1600,
    height: 800,
    stage: "#f6b93b",
  },
  {
    name: "Lumina",
    kind: "Developer tool",
    description: "A production-grade Express.js starter kit written in TypeScript.",
    link: "https://github.com/GlensonAnsin/lumina",
    linkLabel: "View the code",
    image: lumina,
    width: 1600,
    height: 794,
    stage: "#4f46e5",
  },
];

export const inProgress = [
  { name: "Villaria", description: "A web and mobile application for homeowners associations." },
  { name: "Marque", description: "A client approval hub and content engine for social media managers." },
  { name: "Autocast", description: "An AI video auto-publisher for social media platforms." },
];
