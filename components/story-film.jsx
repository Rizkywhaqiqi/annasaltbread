"use client";

import useBackgroundVideo from "@/lib/use-background-video";
import "./story-film.css";

export default function StoryFilm() {
  const { videoRef, playing, paused, toggle } = useBackgroundVideo({
    src: "/video/ana-story-film.mp4",
    mobileSrc: "/video/ana-story-film-mobile.mp4",
    mobileMaxWidth: 760,
    poster: "/images/ana-story-film-poster.webp",
  });
  return (
    <section className="story-film" id="home-story-title" aria-label="Video Ana Saltbread">
      <div className="story-film-frame">
        <video ref={videoRef} className="story-film-video" muted loop playsInline
          preload="none" aria-label="Film Ana Saltbread" tabIndex={-1} />
        <button className="story-film-toggle" type="button" onClick={toggle} aria-pressed={paused}>
          {playing ? "Jeda video" : "Putar video"}
        </button>
      </div>
    </section>
  );
}
