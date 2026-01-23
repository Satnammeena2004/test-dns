import { BlurFade } from "@/components/ui/blur-fade";
import Link from "next/link";
import React from "react";

const GetInTouch = () => {
  return (
    <BlurFade>
      <p className="sm:text-xl px-2 mx-auto  text-gray-600 dark:text-gray-500 max-w-2xl text- text-center ">
        If you&#39;d like to connect or start a conversation, you can find me on{" "}
        <Link
          className="text-sky-300 underline"
          href="https://www.linkedin.com/in/satnam-meena-747a12267"
        >
          LinkedIn
        </Link>
        ,
        <Link className="text-sky-300 underline" href="https://x.com/Satnam_72">
          Twitter
        </Link>
        , or{" "}
        <Link
          className="text-sky-300 underline"
          href="https://www.instagram.com/satnam_0l"
        >
          Instagram
        </Link>
      </p>
    </BlurFade>
  );
};

export default GetInTouch;
