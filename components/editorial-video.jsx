"use client";

import useBackgroundVideo from "@/lib/use-background-video";

export default function EditorialVideo() {
  const { videoRef } = useBackgroundVideo({
    src: "/video/ana.webm",
    poster: "/images/ana-assortment.webp",
  });
  return (
    <div className="home-editorial-video-wrap">
      <video
        ref={videoRef}
        className="home-editorial-video"
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
      />
    </div>
  );
}
