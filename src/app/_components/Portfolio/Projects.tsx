import { BlurFade } from "@/components/ui/blur-fade";
import { project } from "@/lib/data";
import { ProjectCard } from "../project-card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function ProjectGrid() {
  return (
    <Tabs  defaultValue="Full Stack(Next.js)">
      <>
        <TabsList  className="mx-auto mb-6">
          {project.map((categories, id) => (
            <TabsTrigger value={categories.title} key={id}>
              {categories.title}
            </TabsTrigger>
          ))}
        </TabsList>
        {project.map((categories, id) => (
          <TabsContent key={categories.title} value={categories.title}>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 max-w-[800px] mx-auto">
              {categories?.projects?.map((project) => (
                <BlurFade key={project.title} delay={Number(id) *0.05}>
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
          </TabsContent>
        ))}
      </>
    </Tabs>
    /* {project.map((project, id, i) => (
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
      ))} */
  );
}
