"use client";

import useBackgroundVideo from "@/lib/use-background-video";

export default function EditorialVideo() {
  const { videoRef, playing, toggle } = useBackgroundVideo({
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
      <button
        type="button"
        className="home-editorial-video-toggle"
        aria-label={playing ? "Jeda video Ana" : "Putar video Ana"}
        aria-pressed={playing}
        onClick={toggle}
      >
        <span aria-hidden="true">{playing ? "Ⅱ" : "▶"}</span>
      </button>
    </div>
  );
}
