import { SkillsData } from "./types";


export function getCDNUrl() {
    return process.env.CLOUDFRONT_URL;
}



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
        { name: "Express.js", level: 70 },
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






// export const project = [
//     {
//         title: "QueryMind - AI-Powered Natural Language to SQL Query Builder",
//         description:
//             "A Next.js application that lets users query a PostgreSQL database using natural language and visualize the results with tables and charts. Powered by Vercel AI SDK and OpenAI’s GPT-4o model.",
//         dates: "2024",
//         tags: [
//             "Next.js",
//             "AI SDK",
//             "Gemini AI",
//             "PostgreSQL",
//             "Tailwind CSS",
//             "Recharts",
//             "Zod"
//         ] as const,
//         image: "/querymind.png",
//         links: [
//             {
//                 type: "GitHub",
//                 href: "https://github.com/Satnammeena2004/querymind",
//             },
//             {
//                 type: "Website",
//                 href: "https://querymind.satnam.tech",
//             },
//         ],
//     },
//     {
//         title: "Anonify – Anonymous Messaging Platform",
//         description:
//             "A platform to send and receive anonymous messages securely. Integrated with Gemini AI and NextAuth for authentication.",
//         dates: "2024",
//         tags: [
//             "Next.js",
//             "MongoDB",
//             "Gemini AI",
//             "NextAuth",
//             "Shadcn UI",
//             "Tailwind CSS",
//             "Resend",
//             "Zod",
//             "Nodemailer",
//             "Axios"
//         ] as const,
//         image: "/anonify.png",
//         links: [
//             {
//                 type: "GitHub",
//                 href: "https://github.com/Satnammeena2004/anonify",
//             },
//             {
//                 type: "Website",
//                 href: "https://anonify.satnam.tech",
//             },
//         ],
//     },
//     {
//         title: "Payflow – Payment & Transaction Tracker",
//         description:
//             "A modern React application to manage payments and track financial activity with real-time data fetching and a clean UI.",
//         dates: "2024",
//         tags: [
//             "React 18",
//             "TypeScript",
//             "Vite",
//             "Tailwind CSS",
//             "Axios",
//             "SWR",
//             "Zod",
//             "Nodejs",
//             "Expressjs",
//             "Mongoose"
//         ] as const,
//         image: "/payflow_light.png",
//         links: [
//             {
//                 type: "GitHub",
//                 href: "https://github.com/Satnammeena2004/payflow_frontend",
//             },
//             {
//                 type: "Website",
//                 href: "https://payflow.satnam.tech",
//             },
//         ],
//     },
//     {
//         title: "Blogify – Simple Blog Platform",
//         description:
//             "A minimal blog platform where users can write posts with images, read articles, and leave comments. Built with Node.js and MongoDB.",
//         dates: "2023",
//         tags: ["Node.js", "Express", "MongoDB", "JWT", "Multer", "EJS"] as const,
//         image: "/blogify.png",
//         links: [
//             {
//                 type: "GitHub",
//                 href: "https://github.com/Satnammeena2004/blog-app",
//             },
//             {
//                 type: "Website",
//                 href: "https://blog-app-qx4e.onrender.com",
//             },
//         ],
//     },
//     {
//         title: "Brainwave – SaaS Application UI",
//         description:
//             "A fully responsive static SaaS UI page built using React and Tailwind CSS with smooth navigation and visual effects.",
//         dates: "2023",
//         tags: [
//             "React",
//             "Tailwind CSS",
//             "react-router-dom",
//             "react-just-parallax",
//             "scroll-lock",
//         ] as const,
//         image: "/brainwave.png",
//         links: [
//             {
//                 type: "GitHub",
//                 href: "https://github.com/Satnammeena2004/brainwave",
//             },
//             {
//                 type: "Website",
//                 href: "https://brainwave.satnam.tech",
//             },
//         ],
//     },
//     {
//         title: "Bad Word CLI - Profanity Detection & Cleaning Tool",
//         description:
//             "A colorful and user-friendly Node.js CLI tool to detect, filter, and clean profane words using the bad-words package. Supports file processing, custom word management, and real-time console feedback.",
//         dates: "2024",
//         tags: [
//             "Node.js",
//             "CLI",
//             "NPM Package",
//             "JavaScript",
//             "bad-words",
//             "File System",
//             "Command Line Tool"
//         ] as const,
//         image: "/bad-word-cli.png",
//         links: [
//             {
//                 type: "GitHub",
//                 href: "https://github.com/your-username/bad-word-cli", // replace with actual repo link
//             },
//             {
//                 type: "NPM",
//                 href: "https://www.npmjs.com/package/bad-word-cli", // replace if published
//             },
//         ],
//     },
//     {
//         title: "React App CI/CD Deployment to AWS EC2 with GitHub Actions",
//         description:
//             "Automated CI/CD pipeline for deploying a React production build to AWS EC2 using GitHub Actions, pnpm, and PM2. On every push to the master branch, the workflow installs dependencies, builds the app, securely transfers the production bundle via SCP, and serves it using PM2.",
//         dates: "2024",
//         tags: [
//             "React",
//             "GitHub Actions",
//             "CI/CD",
//             "AWS EC2",
//             "PM2",
//             "pnpm",
//             "SCP",
//             "DevOps",
//             "Automation"
//         ] as const,
//         image: "/react-ec2-deployment.png",
//         links: [
//             {
//                 type: "GitHub",
//                 href: "https://github.com/your-username/react-ec2-deployment", // replace with actual repo
//             },
//             {
//                 type: "Live App",
//                 href: "", // optional if deployed publicly
//             },
//         ],
//     },
//     {
//         title: "Simple Backend CI/CD Deployment with GitHub Actions & AWS EC2",
//         description:
//             "Automated CI/CD pipeline for deploying a Node.js backend to AWS EC2 using GitHub Actions. On every push to the main branch, the workflow connects via SSH, pulls the latest code, installs dependencies, builds the project, and restarts the server using PM2.",
//         dates: "2024",
//         tags: [
//             "Node.js",
//             "GitHub Actions",
//             "CI/CD",
//             "AWS EC2",
//             "PM2",
//             "DevOps",
//             "SSH",
//             "Automation"
//         ] as const,
//         image: "/cicd-ec2.png",
//         links: [
//             {
//                 type: "GitHub",
//                 href: "https://github.com/Satnammeena2004/learn-ci-cd",
//             },
//             {
//                 type: "Documentation",
//                 href: "", // optional if you host docs
//             },
//         ],
//     }
// ];

export const project = [
    {
        title: "Full Stack(Next.js)",
        projects: [
            {
                title: "QueryMind - AI-Powered Natural Language to SQL Query Builder",
                description:
                    "A Next.js application that lets users query a PostgreSQL database using natural language and visualize results with tables and charts.",
                dates: "Oct 2025 - Dec 2025",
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
                    { type: "GitHub", href: "https://github.com/Satnammeena2004/querymind" },
                    { type: "Website", href: "https://querymind.satnam.tech" }
                ]
            },
            {
                title: "Anonify – Anonymous Messaging Platform",
                description:
                    "A platform to send and receive anonymous messages securely with authentication and AI integration.",
                dates: "Jan 2025 - Feb 2025",
                tags: [
                    "Next.js",
                    "MongoDB",
                    "Gemini AI",
                    "NextAuth",
                    "Tailwind CSS"
                ] as const,
                image: "/anonify.png",
                links: [
                    { type: "GitHub", href: "https://github.com/Satnammeena2004/anonify" },
                    { type: "Website", href: "https://anonify.satnam.tech" }
                ]
            }
        ]
    },

    {
        title: "MERN",
        projects: [

            {
                title: "Payflow – Payment & Transaction Tracker",
                description:
                    "React-based application to manage payments and track financial activity with backend integration.",
                dates: "May 2024 - July 2024",
                tags: [
                    "React",
                    "TypeScript",
                    "Node.js",
                    "Express",
                    "MongoDB"
                ] as const,
                image: "/payflow_light.png",
                links: [
                    { type: "GitHub", href: "https://github.com/Satnammeena2004/payflow_frontend" },
                    { type: "Website", href: "https://payflow.satnam.tech" }
                ]
            },
            {
                title: "Blogify – Simple Blog Platform",
                description:
                    "Minimal blog platform built using Node.js, Express, and MongoDB with authentication.",
                dates: "2023",
                tags: ["Node.js", "Express", "MongoDB", "JWT"] as const,
                image: "/blogify.png",
                links: [
                    { type: "GitHub", href: "https://github.com/Satnammeena2004/blog-app" },
                    { type: "Website", href: "https://blog-app-qx4e.onrender.com" }
                ]
            }
        ]
    },

    {
        title: "UI(Reactjs)",
        projects: [
            {
                title: "Brainwave – SaaS Application UI",
                description:
                    "Fully responsive SaaS landing page built with React and Tailwind CSS.",
                dates: "Oct 2024 - Nov 2024",
                tags: ["React", "Tailwind CSS"] as const,
                image: "/brainwave.png",
                links: [
                    { type: "GitHub", href: "https://github.com/Satnammeena2004/brainwave" },
                    { type: "Website", href: "https://brainwave.satnam.tech" }
                ]
            }
        ]
    },

    {
        title: "DevOps / CI-CD",
        projects: [
            {
                title: "React App CI/CD Deployment to AWS EC2",
                description:
                    "Automated React deployment to AWS EC2 using GitHub Actions, pnpm, and PM2.",
                dates: "Aug 2025 - Sep 2025",
                tags: ["React", "GitHub Actions", "AWS EC2", "PM2"] as const,
                image: "/react-ci-cd.png",
                links: [
                    { type: "GitHub", href: "https://github.com/Satnammeena2004/react-ec2" }
                ]
            },
            {
                title: "Simple Backend CI/CD Deployment with GitHub Actions",
                description:
                    "Automated backend deployment pipeline using GitHub Actions, SSH, and PM2.",
                dates: "July 2025 - Aug 2025",
                tags: ["Node.js", "GitHub Actions", "AWS EC2", "PM2"] as const,
                image: "/simple-be-ci-cd.png",
                links: [
                    { type: "GitHub", href: "https://github.com/Satnammeena2004/simple_backend_ci-cd" }
                ]
            }
        ]
    },

    {
        title: "NPM CLI Tools",
        projects: [
            {
                title: "Bad Word CLI - Profanity Detection Tool",
                description:
                    "Node.js CLI tool to detect and clean profane words with file support and customization.",
                dates: "Oct 2024 - Nov 2024",
                tags: ["Node.js", "CLI", "NPM Package"] as const,
                image: "/bad-word-cli.png",
                links: [
                    { type: "GitHub", href: "https://github.com/Satnammeena2004/bad-word-cli" },
                    { type: "NPM", href: "https://www.npmjs.com/package/bad-words" }
                ]
            }
        ]
    }
];
