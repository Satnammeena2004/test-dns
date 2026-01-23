import { BlurFade } from "@/components/ui/blur-fade";
import { project } from "@/lib/data";
import { ProjectCard } from "../project-card";

export default function ProjectGrid() {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 max-w-[800px] mx-auto">
      {project.map((project, id, i) => (
        <BlurFade key={project.title} delay={Number(i) * 12 + id * 0.05}>
          <ProjectCard
            key={project.title}
            title={project.title}
            description={project.description}
            dates={project.dates}
            tags={project.tags}
            image={project.image}
            links={project.links}
          />
        </BlurFade>
      ))}
    </div>
  );
}
