import Image from "next/image";
import { BlurFade } from "@/components/ui/blur-fade";
import { Highlighter } from "@/components/ui/highlighter";
import { ParticlesDemo } from "../ParticleTheme";
import { AuroraTextDemo } from "../AuroraDemo";
export default function Hero() {
  return (
    <BlurFade>
      <ParticlesDemo />
      <section
        className="min-h-screen flex flex-col  items-center mt-8 relative overflow-hidden"
        id="home"
      >
        <div className="w-32 h-32 overflow-visible rounded-full my-8">
          <video
            width={100}
            height={100}
            className="rounded-full object-cover"
            src={"/flappy-bird.mp4"}
            autoPlay
            loop
            muted
          />
        
        </div>
        <div className="text-center space-y-6">
          {/* <h1 className="pointer-events-none bg-linear-to-b from-black  to-gray-300/80 bg-clip-text text-center text-4xl sm:text-6xl leading-none font-semibold whitespace-pre-wrap text-transparent dark:from-white from-70% dark:to-slate-900/10 mb-2">
            Hi I&#39;m <span>Satnam</span>
          </h1> */}
          <AuroraTextDemo/>
          <p className="sm:text-xl px-2  text-gray-600 dark:text-gray-500 max-w-2xl mx-auto">
            Full-stack developer passionate about creating beautiful, functional
            web experiences
          </p>
        </div>
        <div className="mt-20 px-2">
          <h2 className="text-4xl font-bold my-2 px-2">About</h2>
          <p className=" mx-auto px-2 max-w-2xl sm:text-md   text-zinc-900 dark:text-gray-300 dark:prose-invert">
            Im a{" "}
            <Highlighter action="underline" color="#FF9800">
              Full Stack Developer
            </Highlighter>{" "}
            and a fresher passionate about building modern and responsive web
            applications. I specialize in{" "}
            <Highlighter action="highlight" color="#87CEFA">
              <span className="dark:text-zinc-900">Next.Js</span>
            </Highlighter>
            the{" "}
            <Highlighter action="highlight" color="#87CEFA">
              <span className="dark:text-zinc-900">MERN stack</span>
            </Highlighter>
            , and I enjoy turning ideas into real-world projects. I completed my
            BCA from Maa Bharti PG College, and Im currently pursuing my{" "}
            <Highlighter action="underline" color="#FF9800">
              {" "}
              MCA from the University of Kota.
            </Highlighter>
          </p>
        </div>
      </section>
    </BlurFade>
  );
}
