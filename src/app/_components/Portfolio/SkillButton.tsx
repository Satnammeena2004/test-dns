import { BlurFade } from "@/components/ui/blur-fade";
import { skillIconsObject } from "@/lib/icons";
import { Category, SkillsData } from "@/lib/types";

export function InteractiveSkillBar({
  tech,
  skills,
}: {
  tech: Category;
  skills: SkillsData;
}) {
  return (
    <div className="space-y-6">
      {skills[tech]?.map((skill) => (
        <div key={skill.name} className="relative">
          <div className="flex justify-between mb-1">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 dark:bg-white rounded-full">
                {skillIconsObject[skill.name]}
              </span>
              <span className="font-medium">{skill.name}</span>
            </div>

            <span className="text-sm text-gray-600 dark:text-gray-200">
              {skill.level}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full dark:bg-zinc-800 h-2">
            <div
              className="bg-blue-600 dark:text-gray-100 dark:bg-stone-200 h-2 rounded-full transition-all duration-700 ease-out"
              style={{
                width: `${skill.level}%`,
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export const SkillGroup = ({ skills }: { skills: SkillsData }) => {
  return (
    <BlurFade>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
        {Object.keys(skills).map((tech) => (
          <div
            key={tech}
            className="mb-10 shadow-md p-4 rounded-lg  dark:border"
          >
            <h2 className="text-2xl font-bold mb-4 uppercase">{tech}</h2>
            <InteractiveSkillBar skills={skills} tech={tech as Category} />
          </div>
        ))}
      </div>
    </BlurFade>
  );
};
