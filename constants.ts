
import { Project, Skill, ProfileData } from './types';

export const PROFILE_DATA: ProfileData = {
  name: "Alex Sterling",
  role: "Senior Full-Stack Engineer",
  tagline: "Building digital experiences that blend performance with aesthetics.",
  bio: "I am a software architect with a passion for building scalable web applications. With over 8 years of experience, I specialize in React ecosystem, cloud infrastructure, and AI-driven automation. When I'm not coding, you'll find me exploring the latest in generative models or hiking in the Pacific Northwest.",
  location: "Seattle, WA",
  email: "alex.sterling@example.com",
  github: "github.com/alexsterling",
  linkedin: "linkedin.com/in/alexsterling",
  twitter: "twitter.com/sterling_dev"
};

export const PROJECTS: Project[] = [
  {
    title: "EcoTrack AI",
    description: "An AI-powered dashboard for monitoring carbon footprints in real-time using IoT data.",
    tags: ["React", "Python", "TensorFlow", "AWS"],
    link: "#",
    image: "https://picsum.photos/seed/project1/800/600"
  },
  {
    title: "SynthUI Library",
    description: "A highly customizable component library for building glass-morphism interfaces.",
    tags: ["TypeScript", "Tailwind", "Storybook"],
    link: "#",
    image: "https://picsum.photos/seed/project2/800/600"
  },
  {
    title: "QuantFlow",
    description: "Distributed workflow engine for high-frequency financial data processing.",
    tags: ["Rust", "Node.js", "Redis", "Docker"],
    link: "#",
    image: "https://picsum.photos/seed/project3/800/600"
  }
];

export const SKILLS: Skill[] = [
  { name: "React / Next.js", category: "Frontend", level: 95 },
  { name: "TypeScript", category: "Frontend", level: 90 },
  { name: "Tailwind CSS", category: "Frontend", level: 98 },
  { name: "Node.js", category: "Backend", level: 85 },
  { name: "PostgreSQL", category: "Backend", level: 80 },
  { name: "GraphQL", category: "Backend", level: 75 },
  { name: "Docker", category: "Tools", level: 70 },
  { name: "Gemini API", category: "Tools", level: 90 }
];
