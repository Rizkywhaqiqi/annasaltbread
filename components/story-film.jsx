"use client";

import useBackgroundVideo from "@/lib/use-background-video";
import "./story-film.css";

export default function StoryFilm() {
  const { videoRef } = useBackgroundVideo({
    src: "/video/ana-story-film.mp4",
    mobileSrc: "/video/ana-story-film-mobile.mp4",
    mobileMaxWidth: 760,
    poster: "/images/ana-story-film-poster.webp",
  });
  return (
    <section className="story-film" id="home-story-title" aria-label="Video Ana Saltbread">
      <div className="story-film-frame">
        <video ref={videoRef} className="story-film-video" muted loop playsInline
          preload="none" aria-hidden="true" tabIndex={-1} />
      </div>
    </section>
  );
}
