"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

/*
 * Full-screen Blue Fish film, right under the hero. Just the video: no text.
 * Computers get the widescreen cut; phones and tablets held upright get a
 * portrait cut that follows the subject of each shot (so nothing important
 * is lost to the narrow screen). Silent loop, plays only while on screen, no buttons.
 */
const FILMS = {
  landscape: {
    webm: "/videos/blue-fish-film-landscape.webm",
    webmType: 'video/webm; codecs="av01.0.08M.08"',
    mp4: "/videos/blue-fish-film-landscape.mp4",
  },
  portrait: {
    webm: "/videos/blue-fish-film-portrait.webm",
    webmType: 'video/webm; codecs="av01.0.04M.08"',
    mp4: "/videos/blue-fish-film-portrait.mp4",
  },
} as const;

type Orientation = keyof typeof FILMS;

const PORTRAIT = "(orientation: portrait)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(PORTRAIT);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}
const getOrientation = (): Orientation => (window.matchMedia(PORTRAIT).matches ? "portrait" : "landscape");
const getServerOrientation = (): Orientation | null => null;

export default function FilmSection() {
  const orientation = useSyncExternalStore(subscribe, getOrientation, getServerOrientation);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Play while at least a quarter of the film is on screen, pause when it leaves.
  // Visitors who ask for less motion see the still first frame instead.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !orientation) return;
    video.muted = true;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!reduceMotion.matches) video.play().catch(() => {});
        } else if (!video.paused) {
          video.pause();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [orientation]);

  const film = orientation ? FILMS[orientation] : null;

  return (
    <section
      id="film"
      aria-label="Blue Fish film"
      data-layout="film"
      className="film-section relative z-0 -mt-20 w-full overflow-hidden bg-[#0B203B]"
    >
      {/* Still frame (first frame of the film) until the video starts */}
      <picture>
        <source media={PORTRAIT} srcSet="/videos/blue-fish-film-portrait.webp" />
        <img
          src="/videos/blue-fish-film-landscape.webp"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
          decoding="async"
        />
      </picture>

      {film && (
        <video
          key={orientation}
          ref={videoRef}
          className="absolute -inset-px h-[calc(100%+2px)] w-[calc(100%+2px)] max-w-none object-cover"
          muted
          loop
          playsInline
          preload="none"
          disablePictureInPicture
          aria-label="Blue Fish film: sushi being made, our dishes, the terrace over the marina and guests celebrating"
        >
          <source src={film.webm} type={film.webmType} />
          <source src={film.mp4} type="video/mp4" />
        </video>
      )}

      {/* Cream wave into the About section (the same wave the hero used to end with) */}
      <div className="absolute inset-x-0 -bottom-px z-10" style={{ lineHeight: 0 }} aria-hidden="true">
        <svg
          viewBox="0 0 1440 80"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          style={{ display: "block", width: "100%", height: "80px" }}
        >
          <path d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z" fill="#FAF7F2" />
        </svg>
      </div>
    </section>
  );
}
