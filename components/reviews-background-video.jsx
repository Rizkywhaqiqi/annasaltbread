"use client";

import useBackgroundVideo from "@/lib/use-background-video";

export default function ReviewsBackgroundVideo() {
  const { videoRef, playing, paused, toggle } = useBackgroundVideo({
    src: "/video/ana-reviews-bg.mp4",
    mobileSrc: "/video/ana-reviews-bg-mobile.mp4",
    poster: "/images/ana-reviews-bg-poster.webp",
  });
  return (
    <>
      <video ref={videoRef} className="reviews-background-video" muted loop playsInline
        preload="none" aria-hidden="true" tabIndex={-1} />
      <button className="reviews-video-toggle" type="button" aria-pressed={paused}
        onClick={toggle}>
        {playing ? "Jeda video" : "Putar video"}
      </button>
    </>
  );
}
