"use client";

import { useEffect, useRef, useState } from "react";
import { motionAllowed } from "@/lib/motion";

export default function ReviewsBackgroundVideo() {
  const videoRef = useRef(null);
  const [paused, setPaused] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    let visible = false;
    let cancelled = false;
    const sync = () => {
      if (cancelled) return;
      if (paused || !visible || document.hidden || !motionAllowed()) video.pause();
      else if (video.paused) video.play().catch(() => {});
    };
    const viewport = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    }, { threshold: 0.1 });
    viewport.observe(video);
    const preference = new MutationObserver(sync);
    preference.observe(document.documentElement, { attributes: true, attributeFilter: ["data-motion"] });
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    media.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      cancelled = true;
      viewport.disconnect();
      preference.disconnect();
      media.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      video.pause();
    };
  }, [paused]);

  return (
    <>
      <video ref={videoRef} className="reviews-background-video" muted loop playsInline
        preload="none" poster="/images/ana-reviews-bg-poster.webp" aria-hidden="true" tabIndex={-1}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}>
        <source src="/video/ana-reviews-bg-mobile.mp4" media="(max-width: 600px)" type="video/mp4" />
        <source src="/video/ana-reviews-bg.mp4" type="video/mp4" />
      </video>
      <button className="reviews-video-toggle" type="button" aria-pressed={paused}
        onClick={() => setPaused(!paused)} hidden={!playing && !paused}>
        {paused ? "Lanjutkan video" : "Jeda video"}
      </button>
    </>
  );
}
