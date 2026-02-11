import { SkillsData } from "./types";






export const education_data = [
    // {
    //     logoUrl: "/uok.gif",
    //     title: "University of Kota",
    //     degree: "Master Of Computer Application (MCA)",
    //     period: "Present"

    // },
    {
        logoUrl: "/mb.png",
        title: "Maa Bharti PG College",
        degree: "Bachelor of Computer Applications (BCA)",
        period: "May 2022 - July 2025",
        percentage: "8.4 CGPA"
    },
]









export const skills: SkillsData = {
    techStack: [
        { name: "JavaScript", level: 75 },
        { name: "TypeScript", level: 55 },
        { name: "React", level: 70 },
        { name: "Next.js", level: 65 },
        { name: "Express.js", level:70 },
        { name: "EJS", level: 75 },
    ],

    libraries: [
        { name: "Redux Toolkit", level: 65 },
        { name: "React Router", level: 80 },
        { name: "Tailwind CSS", level: 70 },
        { name: "Shadcn UI", level: 50 },
        { name: "Mongoose", level: 60 },
        { name: "Prisma ORM", level: 50 },
    ],

    backend: [
        { name: "Node.js", level: 75 },
        { name: "REST API Development", level: 80 },
        { name: "Authentication (Auth.js)", level: 70 },
    ],

    databases: [
        { name: "MongoDB", level: 70 },
        { name: "MySQL", level: 75 },
        { name: "PostgreSQL", level: 65 },
    ],

    devops: [
        { name: "Docker", level: 50 },
        { name: "AWS EC2", level: 55 },
        { name: "Nginx", level: 55 },
        { name: "GitHub Actions", level: 55 },
    ],

    tools: [
        { name: "Git", level: 70 },
        { name: "GitHub", level: 65 },
        { name: "Postman", level: 75 },
    ],

    system: [
        { name: "Linux Basics", level: 35 },
        { name: "Bash Scripting", level: 30 },
    ],
};






export const project = [
    {
        title: "QueryMind - AI-Powered Natural Language to SQL Query Builder",
        description:
            "A Next.js application that lets users query a PostgreSQL database using natural language and visualize the results with tables and charts. Powered by Vercel AI SDK and OpenAI’s GPT-4o model.",
        dates: "2024",
        tags: [
            "Next.js",
            "AI SDK",
            "Gemini AI",
            "PostgreSQL",
            "Tailwind CSS",
            "Recharts",
            "Zod"
        ] as const,
        image: "/querymind.png",
        links: [
            {
                type: "GitHub",
                href: "https://github.com/Satnammeena2004/querymind",
            },
            {
                type: "Website",
                href: "https://querymind.satnam.tech",
            },
        ],
    },
    {
        title: "Anonify – Anonymous Messaging Platform",
        description:
            "A platform to send and receive anonymous messages securely. Integrated with Gemini AI and NextAuth for authentication.",
        dates: "2024",
        tags: [
            "Next.js",
            "MongoDB",
            "Gemini AI",
            "NextAuth",
            "Shadcn UI",
            "Tailwind CSS",
            "Resend",
            "Zod",
            "Nodemailer",
            "Axios"
        ] as const,
        image: "/anonify.png",
        links: [
            {
                type: "GitHub",
                href: "https://github.com/Satnammeena2004/anonify",
            },
            {
                type: "Website",
                href: "https://anonify.satnam.tech",
            },
        ],
    },
    {
        title: "Payflow – Payment & Transaction Tracker",
        description:
            "A modern React application to manage payments and track financial activity with real-time data fetching and a clean UI.",
        dates: "2024",
        tags: [
            "React 18",
            "TypeScript",
            "Vite",
            "Tailwind CSS",
            "Axios",
            "SWR",
            "Zod",
            "Nodejs",
            "Expressjs",
            "Mongoose"
        ] as const,
        image: "/payflow_light.png",
        links: [
            {
                type: "GitHub",
                href: "https://github.com/Satnammeena2004/payflow_frontend",
            },
            {
                type: "Website",
                href: "https://payflow.satnam.tech",
            },
        ],
    },
    {
        title: "Blogify – Simple Blog Platform",
        description:
            "A minimal blog platform where users can write posts with images, read articles, and leave comments. Built with Node.js and MongoDB.",
        dates: "2023",
        tags: ["Node.js", "Express", "MongoDB", "JWT", "Multer", "EJS"] as const,
        image: "/blogify.png",
        links: [
            {
                type: "GitHub",
                href: "https://github.com/Satnammeena2004/blog-app",
            },
            {
                type: "Website",
                href: "https://blog-app-qx4e.onrender.com",
            },
        ],
    },
    {
        title: "Brainwave – SaaS Application UI",
        description:
            "A fully responsive static SaaS UI page built using React and Tailwind CSS with smooth navigation and visual effects.",
        dates: "2023",
        tags: [
            "React",
            "Tailwind CSS",
            "react-router-dom",
            "react-just-parallax",
            "scroll-lock",
        ] as const,
        image: "/brainwave.png",
        links: [
            {
                type: "GitHub",
                href: "https://github.com/Satnammeena2004/brainwave",
            },
            {
                type: "Website",
                href: "https://brainwave.satnam.tech",
            },
        ],
    },
];

