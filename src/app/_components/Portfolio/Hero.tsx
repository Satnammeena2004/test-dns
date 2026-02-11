import { BlurFade } from "@/components/ui/blur-fade";
import { Highlighter } from "@/components/ui/highlighter";
import { ParticlesDemo } from "../ParticleTheme";
import { AuroraTextDemo } from "../AuroraDemo";
import HeroVideo from "./HeroVideo";
export default function Hero() {
  return (
    <BlurFade>
      <ParticlesDemo />
      <section
        className="min-h-screen flex flex-col  items-center mt-8 relative overflow-hidden"
        id="home"
      >
        <div className="w-32 h-32 overflow-visible rounded-full my-8">
          <HeroVideo />
        </div>
        <div className="text-center space-y-6">
          {/* <h1 className="pointer-events-none bg-linear-to-b from-black  to-gray-300/80 bg-clip-text text-center text-4xl sm:text-6xl leading-none font-semibold whitespace-pre-wrap text-transparent dark:from-white from-70% dark:to-slate-900/10 mb-2">
            Hi I&#39;m <span>Satnam</span>
          </h1> */}
          <AuroraTextDemo />
          <p className="sm:text-xl px-2  text-gray-600 dark:text-gray-500 max-w-2xl mx-auto">
            Full-stack developer passionate about creating beautiful, functional
            web experiences
          </p>
        </div>
        <div className="mt-20 px-2">
          <h2 className="text-4xl font-bold my-2 px-2">About</h2>
          <p className="mx-auto text-justify px-2 max-w-2xl sm:text-md text-zinc-900 dark:text-gray-300 dark:prose-invert">
            I&#39;m a{" "}
            <Highlighter action="underline" color="#FF9800">
              Full-stack developer
            </Highlighter>{" "}
            passionate about creating modern, responsive web applications.
            Recent BCA graduate from Maa Bharti PG College with 8.4 CGPA. I
            specialize in the{" "}
            <Highlighter action="highlight" color="#87CEFA">
              <span className="dark:text-zinc-900">MERN stack</span>
            </Highlighter>
            ,{" "}
            <Highlighter action="highlight" color="#87CEFA">
              <span className="dark:text-zinc-900">Next.js</span>
            </Highlighter>
            , and TypeScript, with experience building production-ready
            applications including AI-powered tools and payment trackers.<br/> Strong
            expertise in React ecosystem, database management, and{" "}
            <Highlighter action="underline" color="#FF9800">
              modern development practices
            </Highlighter>
            .
          </p>
        </div>
      </section>
    </BlurFade>
  );
}
