"use client";

import { useEffect, useRef, useState } from "react";
import { motionAllowed } from "@/lib/motion";

export default function HeroVideo() {
  const video = useRef(null);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const element = video.current;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = true;
    const sync = () => {
      if (paused || !visible || document.hidden || !motionAllowed()) element.pause();
      else element.play().catch(() => {});
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    const preferences = new MutationObserver(sync);
    preferences.observe(document.documentElement, { attributes: true, attributeFilter: ["data-motion"] });
    observer.observe(element);
    media.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => {
      observer.disconnect();
      preferences.disconnect();
      media.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      element.pause();
    };
  }, [paused]);
  return (
    <>
      <video ref={video} className="hero-background-video" muted loop playsInline
        preload="auto" poster="/images/ana-home-hero-poster.webp" aria-hidden="true">
        <source src="/video/ana-home-hero.mp4" type="video/mp4" />
      </video>
      <button className="hero-video-toggle" type="button" aria-pressed={paused}
        onClick={() => setPaused(!paused)}>
        {paused ? "Putar video" : "Jeda video"}
      </button>
    </>
  );
}
