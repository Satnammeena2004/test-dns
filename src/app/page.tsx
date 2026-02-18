import Hero from "./_components/Portfolio/Hero";
import { SkillGroup } from "./_components/Portfolio/SkillButton";
import Section from "./_components/Section";
import ProjectGrid from "./_components/Portfolio/Projects";
import Educations from "./_components/Portfolio/Education";
import { skills } from "@/lib/data";
import Image from "next/image";
import GetInTouch from "./_components/Portfolio/GetInTouch";
import SendMail from "./_components/SendMail";

export default function Home() {
  return (
    <div className="font-sans mx-auto relative max-w-4xl ">
      <main className="max-w-4xl mx-auto ">
        <Hero />
        <Section subHeading="Educations" id="educations">
          <Educations />
        </Section>
        <Section id="skills" subHeading="Skills">
          <SkillGroup skills={skills} />
        </Section>
        <Section subHeading="Projects" className="overflow-hidden">
          <ProjectGrid />
        </Section>
        <Section subHeading="Get In Touch" className="overflow-hidden">
          <GetInTouch />
        </Section>
      </main>
      <footer className="row-start-3 flex gap-6 flex-wrap items-center justify-center">
        <Section className="">
          {null}
          <SendMail />
          <div className="w-48 h-48 rounded-full mx-auto overflow-hidden my-4">
            <Image
              width={200}
              height={200}
              className="rounded-full object-cover "
              src={process.env.CLOUDFRONT_URL + "/stnm.png"}
              alt="my image"
            />
          </div>
        </Section>
      </footer>
    </div>
  );
}
