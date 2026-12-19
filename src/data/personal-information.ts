import ghostAvatar from "../assets/images/ghost-avatar.png";
import formalPic from "../assets/images/formal-pic.jpg";
import ghostlyGamersImg from "../assets/images/ghostly-gamers.png";
import autoAiderImg from "../assets/images/auto-aider.png";
import ustpGPACalculatorImg from "../assets/images/ustp-gpa-calculator.png";
import luminaImg from "../assets/images/lumina.png";
import yureime from "../assets/images/yureime.png";

export type ProjectCategory = "Web" | "Mobile" | "Desktop" | "Games" | "Tooling";
export type ProjectStatus = "Live" | "Beta" | "Open source" | "Download" | "In development";

export interface Project {
  projectName: string;
  description: string;
  category: ProjectCategory;
  status: ProjectStatus;
  tags: string[];
  link?: string;
  image?: string;
}

export const personalInfo = {
  name: "Glenson Montellano Ansin",
  photo: { light: formalPic, dark: ghostAvatar },
  university: "University of Science and Technology of Southern Philippines",
  location: "Cagayan de Oro, Philippines",
  about: {
    paragraph1:
      "I am a Full-Stack Developer specializing in building scalable web and mobile applications. For me, coding is more than just writing code, it's about turning abstract ideas into tangible, user-friendly realities. I also do automation with Python to streamline complex workflows like sales reporting and web scraping. I am constantly refining my coding practices, ensuring that the applications I build are robust, maintainable, and up to modern industry standards.",
    paragraph2:
      "When I'm not debugging or architecting systems, you can find me immersing myself in video games, exploring new movies, or curating music playlists. I believe that maintaining a creative balance outside of coding keeps my problem-solving skills sharp.",
  },
  technicalSkills: {
    languages: [
      {
        name: "Javascript",
        icon: "javascript",
      },
      {
        name: "Typescript",
        icon: "typescript",
      },
      {
        name: "Python",
        icon: "python",
      },
      {
        name: "PHP",
        icon: "php",
      },
      {
        name: "C++",
        icon: "cplusplus",
      },
      {
        name: "Java",
        icon: "java",
      },
    ],
    frontend: [
      {
        name: "React",
        icon: "react",
      },
      {
        name: "Next.js",
        icon: "nextjs",
      },
      {
        name: "Vite",
        icon: "vitejs",
      },
      {
        name: "Tailwind CSS",
        icon: "tailwindcss",
      },
      {
        name: "Electron",
        icon: "electron",
      },
      {
        name: "Bootstrap",
        icon: "bootstrap",
      },
      {
        name: "HTML5",
        icon: "html5",
      },
      {
        name: "CSS",
        icon: "css3",
      },
    ],
    backend: [
      {
        name: "Node.js",
        icon: "nodejs",
      },
      {
        name: "Express.js",
        icon: "express",
      },
      {
        name: "Laravel",
        icon: "laravel",
      },
    ],
    mobile: [
      {
        name: "React Native",
        icon: "react",
      },
      {
        name: "Flutter",
        icon: "flutter",
      },
    ],
    database: [
      {
        name: "PostgreSQL",
        icon: "postgresql",
      },
      {
        name: "MySQL",
        icon: "mysql",
      },
      {
        name: "MongoDB",
        icon: "mongodb",
      },
      {
        name: "SQLite",
        icon: "sqlite",
      },
    ],
    tools: [
      {
        name: "Git",
        icon: "git",
      },
      {
        name: "Figma",
        icon: "figma",
      },
      {
        name: "Postman",
        icon: "postman",
      },
      {
        name: "Github Actions",
        icon: "githubactions",
      },
      {
        name: "Docker",
        icon: "docker",
      },
      {
        name: "Google Cloud Platform",
        icon: "googlecloud",
      },
      {
        name: "Firebase",
        icon: "firebase",
      },
    ],
  },
  projects: [
    {
      projectName: "Ghostly Gamers",
      description: "Find your next game to play across every platform, all in one place.",
      category: "Web",
      status: "Live",
      tags: [],
      link: "https://ghostlygamers.vercel.app/",
      image: ghostlyGamersImg,
    },
    {
      projectName: "Auto AIDER",
      description:
        "A smart car diagnostic app that reads OBD-II data and locates nearby auto repair shops.",
      category: "Mobile",
      status: "Beta",
      tags: ["OBD-II"],
      link: "https://github.com/GlensonAnsin/auto-aider-app/releases/tag/v1.0.0-beta.1",
      image: autoAiderImg,
    },
    {
      projectName: "USTP GPA Calculator",
      description:
        "Calculates GPA for USTP students, based on the 2023 edition of the student handbook.",
      category: "Web",
      status: "Live",
      tags: ["TypeScript"],
      link: "https://ustpgpacalculator.vercel.app/",
      image: ustpGPACalculatorImg,
    },
    {
      projectName: "YureiMe",
      description: "An anime streaming platform.",
      category: "Web",
      status: "Live",
      tags: ["TypeScript"],
      link: "https://yureime.vercel.app/",
      image: yureime,
    },
    {
      projectName: "Lumina",
      description:
        "A production-grade monolithic starter kit featuring Express, React, Vite and Inertia.js.",
      category: "Tooling",
      status: "Open source",
      tags: ["TypeScript", "Express", "React", "Vite", "Inertia.js"],
      link: "https://github.com/GlensonAnsin/lumina",
      image: luminaImg,
    },
    {
      projectName: "Orca Sync",
      description:
        "Keeps your Claude skills, agents and memory in sync across machines.",
      category: "Tooling",
      status: "Open source",
      tags: ["Python"],
      link: "https://github.com/GlensonAnsin/orca-sync",
    },
    {
      projectName: "Villaria",
      description: "A web and mobile application for homeowners associations.",
      category: "Web",
      status: "In development",
      tags: ["TypeScript", "Flutter"],
    },
    {
      projectName: "Marque",
      description: "A client approval hub and content engine for social media managers.",
      category: "Web",
      status: "In development",
      tags: ["TypeScript"],
      link: "https://marque-sigma.vercel.app",
    },
    {
      projectName: "Autocast",
      description: "An AI video auto-publisher for social media platforms.",
      category: "Web",
      status: "In development",
      tags: [],
    },
    {
      projectName: "Moosix",
      description: "Mood + Music. An Android app that pairs your music with your mood.",
      category: "Mobile",
      status: "Download",
      tags: ["Android"],
      link: "https://github.com/GlensonAnsin/moosix-releases",
    },
    {
      projectName: "Stillwave",
      description: "Real-time microphone noise cancellation for calls, streams and recordings.",
      category: "Desktop",
      status: "Download",
      tags: ["Rust"],
      link: "https://github.com/GlensonAnsin/stillwave-releases",
    },
    {
      projectName: "Diskuick",
      description: "A Windows tray app that keeps your SSD active so it stays responsive.",
      category: "Desktop",
      status: "Download",
      tags: ["Python", "Windows"],
      link: "https://github.com/GlensonAnsin/diskuick-releases",
    },
    {
      projectName: "Wyrmstead",
      description: "A Roblox game built with Luau.",
      category: "Games",
      status: "In development",
      tags: ["Luau", "Roblox"],
    },
    {
      projectName: "Last Stop Bus Simulator",
      description: "A bus simulation game built in C#.",
      category: "Games",
      status: "In development",
      tags: ["C#"],
    },
  ] as Project[],
};
