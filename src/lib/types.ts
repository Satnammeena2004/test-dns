import { JSX } from "react";
import { SkillToIconsJSX } from "./icons";

export interface ProjectCardProps {
    title: string;
    href?: string;
    description: string;
    dates: string;
    tags: readonly string[];
    link?: string;
    image?: string;
    video?: string;
    links?: {
        type: string;
        href: string;
    }[];
    className?: string;
}



export type SkillCategory = {
    name: SkillToIconsJSX;
    level?: number;
    icon?: JSX.Element;
}

// export type Skill =
//     | "JavaScript"
//     | "TypeScript"
//     | "React"
//     | "Next.js"
//     | "Express.js"
//     | "EJS"
//     | "Redux Toolkit"
//     | "React Router"
//     | "Tailwind CSS"
//     | "Shadcn UI"
//     | "Mongoose"
//     | "Prisma ORM"
//     | "Node.js"
//     | "REST API Development"
//     | "Authentication (Auth.js)"
//     | "MongoDB"
//     | "MySQL"
//     | "PostgreSQL"
//     | "Docker"
//     | "AWS EC2"
//     | "Nginx"
//     | "GitHub Actions"
//     | "Git"
//     | "GitHub"
//     | "Postman"
//     | "Linux Basics"
//     | "Bash Scripting";


export type Category = "techStack" | "libraries" | "backend" | "databases" | "devops" | "tools" | "system";


export interface Project {
    id: string;
    title: string;
    description: string;
    image: string;
    technologies: string[];
    liveUrl?: string;
    githubUrl?: string;
}

export type SkillsData = Record<Category, SkillCategory[]>;