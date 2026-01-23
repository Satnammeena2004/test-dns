import { cn } from "@/lib/utils";
import { ReactNode } from "react";

const Section = ({
  heading,
  children,
  subHeading,
  id,
  className,
}: {
  id?: string;
  heading?: string;
  children: ReactNode;
  subHeading?: string;
  className?: string;
}) => {
  return (
    <section
      id={id}
      className={cn("max-w-7xl px-4 py-14 sm:p-16 mx-auto relative ", className)}
    >
      <div className="flex flex-col items-center justify-center space-y-4">
        <div className="space-y-4">
          {heading && (
            <h1 className="absolute top-14 -translate-x-1/2 left-1/2 inline-block rounded-lg bg-foreground text-background px-3 py-1 text-sm text-center">
              {heading}
            </h1>
          )}
          <h2 className="text-[40px]  font-bold tracking-tighter sm:text-5xl sm:mb-10 mb-6  ">
            {subHeading}
          </h2>
        </div>
        <div className="w-full">{children}</div>
      </div>
    </section>
  );
};

export default Section;
