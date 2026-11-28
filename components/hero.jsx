"use client";
import { motionAllowed } from "@/lib/motion";
import { BRAND } from "@/lib/content";
import Image from "next/image";
import Link from "next/link";
import { useRef, useEffect } from "react";
import { Arrow } from "@/components/icons";
import BrandFlower from "@/components/brand-flower";
import HeroVideo from "@/components/hero-video";
import "./hero.css";
export default function Hero({ variant = "home", children }) {
  const isMenu = variant === "menu";
  const scene = useRef(null);
  const frame = useRef(0);
  useEffect(() => {
    let scrollFrame = 0;
    function update() {
      // Scroll parallax is a desktop enhancement, not work required on touch devices.
      if (!motionAllowed() || !window.matchMedia("(min-width: 901px) and (pointer: fine)").matches) return;
      cancelAnimationFrame(scrollFrame);
      scrollFrame = requestAnimationFrame(() => {
        if (!scene.current) return;
        const r = scene.current.getBoundingClientRect();
        const progress = Math.min(1, Math.max(0, -r.top / r.height));
        scene.current.style.setProperty("--scroll-shift", `${progress * 65}px`);
      });
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      cancelAnimationFrame(scrollFrame);
      cancelAnimationFrame(frame.current);
    };
  }, []);
  function move(e) {
    if (!window.matchMedia("(pointer:fine)").matches || !motionAllowed()) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      scene.current?.style.setProperty("--mx", `${x * 24}px`);
      scene.current?.style.setProperty("--my", `${y * 18}px`);
      scene.current?.style.setProperty("--rx", `${-y * 8}deg`);
      scene.current?.style.setProperty("--ry", `${x * 10}deg`);
    });
  }
  function reset() {
    cancelAnimationFrame(frame.current);
    for (const k of ["--mx", "--my", "--rx", "--ry"])
      scene.current?.style.removeProperty(k);
  }
  return (
    <section
      className={`brand-hero ${isMenu ? "menu-hero" : "video-hero"}`}
      ref={scene}
      onPointerMove={move}
      onPointerLeave={reset}
    >
      {!isMenu && <HeroVideo />}
      {!isMenu && <>
      <div className="brand-top">
        <span className="hero-edition" aria-hidden="true">THE LITTLE JOY OF EVERY DAY · ANA</span>
      </div>
      <div className="brand-heading">
        <h1>
          <span className="hero-brand-lockup">
            <Image
              src="/graphics/ana-wordmark-white.svg"
              alt="Ana Salt Bread"
              width={1330}
              height={556}
              className="hero-official-wordmark"
              unoptimized
              preload
            />
          </span>
        </h1>
        <em className="hero-brand-tagline">
          <span>Crisp.</span> <span>Buttery.</span> <span>Elevated.</span>
        </em>
      </div>
      </>}
      {isMenu && children}
      {isMenu && <div className="brand-stage">
        <span className="brand-outline" aria-hidden="true">
          ANA SALT BREAD
        </span>
        <div className="brand-orbit orbit-savory">
          <div
            className="bread-scroll-layer"
            data-scroll-bread
            data-bread-side="left"
          >
            <Link
              className="brand-bread bread-savory"
              href="/menu#menu-best-sellers"
              aria-label="Lihat salt bread gurih"
            >
              <Image
                src="/graphics/savory-cutout.png"
                width={900}
                height={600}
                sizes="(max-width:720px) 60vw,35vw"
                alt="Salt bread Ana dengan saus dan daun bawang"
                loading="lazy"
              />
            </Link>
          </div>
        </div>
        <div className="brand-orbit orbit-cream">
          <div
            className="bread-scroll-layer"
            data-scroll-bread
            data-bread-side="left"
          >
            <Link
              className="brand-bread bread-cream"
              href="/menu#menu-best-sellers"
              aria-label="Lihat salt bread isian krim"
            >
              <Image
                src="/graphics/cream-cutout.png"
                width={900}
                height={600}
                sizes="(max-width:720px) 75vw,43vw"
                alt="Salt bread Ana dengan isian krim"
                loading="eager"
                fetchPriority="high"
              />
            </Link>
          </div>
        </div>
        <div className="brand-orbit orbit-chocolate">
          <div
            className="bread-scroll-layer"
            data-scroll-bread
            data-bread-side="right"
          >
            <Link
              className="brand-bread bread-chocolate"
              href="/menu#menu-best-sellers"
              aria-label="Lihat salt bread cokelat"
            >
              <Image
                src="/graphics/chocolate-cutout.png"
                width={900}
                height={600}
                sizes="(max-width:720px) 55vw,33vw"
                alt="Salt bread Ana berlapis cokelat"
                loading="lazy"
              />
            </Link>
          </div>
        </div>
        <BrandFlower className="stage-flower" />
      </div>
      }
      {!isMenu && <div className="brand-hero-bottom">
        <p className="hero-bottom-note">Everyday moments.<br />A little better with Ana.</p>
        <div className="brand-actions">
          <Link href="/menu" className="button dark">
            Lihat menu <Arrow />
          </Link>
          <a
            href={BRAND.orderUrl}
            className="text-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            Pesan sekarang <Arrow />
          </a>
        </div>
      </div>}
    </section>
  );
}
