"use client";

import useBackgroundVideo from "@/lib/use-background-video";

export default function HeroVideo() {
  const { videoRef, playing, paused, toggle } = useBackgroundVideo({ src: "/video/ana-home-hero.mp4" });
  return (
    <>
      <video ref={videoRef} className="hero-background-video" muted loop playsInline
        preload="none" poster="/images/ana-home-hero-poster.webp" aria-hidden="true">
      </video>
      <button className="hero-video-toggle" type="button" aria-pressed={paused}
        onClick={toggle}>
        {playing ? "Jeda video" : "Putar video"}
      </button>
    </>
  );
}
