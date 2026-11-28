"use client";

import { useEffect, useRef, useState } from "react";
import { motionAllowed } from "@/lib/motion";

// No media URL is attached until it is visible and playback is permitted.
// Posters remain available when autoplay is blocked or the visitor saves data.
export default function useBackgroundVideo({ src, mobileSrc, mobileMaxWidth = 600, poster }) {
  const videoRef = useRef(null);
  const [choice, setChoice] = useState("auto");
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    let visible = false;
    let cancelled = false;
    const connection = navigator.connection;
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

    const allowed = () => choice === "play" || (
      choice === "auto" && motionAllowed() && !connection?.saveData &&
      !["slow-2g", "2g"].includes(connection?.effectiveType)
    );
    const shouldPlay = () => !cancelled && visible && !document.hidden && allowed();
    const sync = () => {
      if (cancelled) return;
      if (visible && poster && !video.getAttribute("poster")) video.poster = poster;
      if (!shouldPlay()) {
        video.pause();
        setPlaying(false);
        return;
      }
      if (!video.getAttribute("src")) {
        video.src = mobileSrc && matchMedia(`(max-width: ${mobileMaxWidth}px)`).matches ? mobileSrc : src;
        video.load();
      }
      if (video.paused) video.play().catch(() => { if (!cancelled) setPlaying(false); });
    };
    const onPlay = () => {
      // A pending play promise may resolve after the visitor has scrolled away.
      if (!shouldPlay()) video.pause();
      else setPlaying(true);
    };
    const onPause = () => { if (!cancelled) setPlaying(false); };
    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onPause);

    const observer = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    }, { threshold: 0.1 });
    if (observer) observer.observe(video);
    else {
      const box = video.getBoundingClientRect();
      visible = box.bottom > 0 && box.top < innerHeight;
      sync();
    }
    const preferences = new MutationObserver(sync);
    preferences.observe(document.documentElement, { attributes: true, attributeFilter: ["data-motion"] });
    reducedMotion.addEventListener("change", sync);
    connection?.addEventListener?.("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      cancelled = true;
      observer?.disconnect();
      preferences.disconnect();
      reducedMotion.removeEventListener("change", sync);
      connection?.removeEventListener?.("change", sync);
      document.removeEventListener("visibilitychange", sync);
      video.removeEventListener("play", onPlay);
      video.removeEventListener("pause", onPause);
      video.pause();
    };
  }, [choice, src, mobileSrc, mobileMaxWidth, poster]);

  return { videoRef, playing, paused: choice === "pause", toggle: () => setChoice(playing ? "pause" : "play") };
}
