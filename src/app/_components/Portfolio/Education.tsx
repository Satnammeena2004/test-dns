import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardHeader } from "@/components/ui/card";
import { education_data } from "@/lib/data";
import React from "react";

export type EducationCardProps = {
  logoUrl: string;
  title: string;
  degree?: string;
  period: string;
  percentage?: string;
};
export const EducationCard = ({
  logoUrl,
  title,
  degree,
  percentage,

  period,
}: EducationCardProps) => {
  return (
    <Card className="flex my-3 justify-center border-none">
      <div className=" ml-4 items-center flex  group w-full">
        <div>
          <Avatar className="border size-12  bg-muted-background dark:bg-foreground">
            <AvatarImage src={process.env.CLOUDFRONT_URL+logoUrl} alt={title} className="object-contain" />
            <AvatarFallback>{title[0]}</AvatarFallback>
          </Avatar>
        </div>
        <CardHeader className="flex-1 -ml-4">
          <div className="flex items-center justify-between gap-x-2 text-base">
            <h3 className="inline-flex items-center justify-center font-semibold leading-none text-xs sm:text-sm">
              {title}
            </h3>
            <div>
              <div className="text-xs sm:text-sm tabular-nums text-muted-foreground text-right pr-2">
                {period}
              </div>
            </div>
          </div>

          {degree && (
            <div className="flex justify-between pr-2 items-center">
            <div className="font-sans text-xs text-left">{degree}</div>
            <div className="font-sans text-xs text-muted-foreground"> {percentage}</div>
            </div>
          )}
        </CardHeader>
      </div>
    </Card>
  );
};

const Educations = () => {
  return (
    // <BlurFade>
    <div className="w-full">
      {education_data.map((education, index) => (
        <EducationCard key={index} {...education} />
      ))}
    </div>
    // </BlurFade>
  );
};

export default Educations;
