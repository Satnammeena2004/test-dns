"use client";

import { useEffect, useRef } from "react";

const HeroVideo = () => {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    if (ref.current) {
      ref.current.playbackRate = 0.7;
    }
  }, []);
  return (
    <video
      ref={ref}
      width={100}
      height={100}
      className="rounded-full object-cover"
      src={"/flappy-bird.mp4"}
      autoPlay
      loop
      muted
    />
  );
};

export default HeroVideo;
