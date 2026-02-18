import { Badge } from "@/components/ui/badge";
import { BorderBeam } from "@/components/ui/border-beam";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ProjectCardProps } from "@/lib/types";
import { cn } from "@/lib/utils";
import { EarthIcon, Github } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function ProjectCard({
  title,
  description,
  dates,
  tags,
  link,
  image,
  links,
  className,
}: ProjectCardProps) {
  return (
    <Card
      className={cn(
        "flex gap-1  p-3 flex-col overflow-hidden border hover:shadow-lg transition-all duration-300 ease-out h-full",
        className,
      )}
    >
      {image && (
        <Image
          src={process.env.CLOUDFRONT_URL + image}
          alt={title}
          width={500}
          height={500}
          className="h-48 w-full overflow-hidden  rounded-sm "
        />
      )}
      <CardHeader className="px-2">
        <div className="space-y-1">
          <CardTitle className="mt-1 text-base">{title}</CardTitle>
          <time className="font-sans text-xs">{dates}</time>
          <div className="hidden font-sans text-xs underline print:visible">
            {link?.replace("https://", "").replace("www.", "").replace("/", "")}
          </div>
          <p className=" max-w-full text-pretty font-sans text-xs text-muted-foreground dark:prose-invert">
            {description}
          </p>
        </div>
      </CardHeader>
      <CardContent className="mt-auto flex flex-col px-2">
        {tags && tags.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1">
            {tags?.map((tag) => (
              <Badge
                className="px-1 py-0 text-[10px]"
                variant="secondary"
                key={tag}
              >
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </CardContent>
      <CardFooter className="px-2 p-2">
        {links && links.length > 0 && (
          <div className="flex flex-row flex-wrap items-start gap-1">
            {links?.map((link, idx) => (
              <Link href={link?.href} key={idx} target="_blank">
                <Badge key={idx} className="flex gap-2 px-2 py-1 text-[10px]">
                  {link.type === "Github" ? <Github /> : <EarthIcon />}
                  {link.type}
                </Badge>
              </Link>
            ))}
          </div>
        )}
      </CardFooter>
      <BorderBeam
        duration={7}
        delay={3}
        size={400}
        borderWidth={1}
        className="from-transparent via-blue-400 to-transparent"
        // className="from-transparent via-green-500 to-transparent"
      />
      {/* <BorderBeam
        duration={6}
        size={400}
        className="from-transparent via-red-400 to-transparent"
      /> */}
    </Card>
  );
}
