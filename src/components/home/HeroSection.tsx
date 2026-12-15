"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { siteConfig } from "@/data/siteConfig";
import { SkeletonOverlay, useImageLoaded } from "@/components/ui/ImageSkeleton";

/*
 * The sushi stage is 100 units wide and STAGE_H units tall.
 * x / w / y are all in units of the stage width (y is turned into % of the height).
 */
const STAGE_H = 114;

type Piece = {
  key: string;
  alt: string;
  src: string;
  srcSet: string;
  sizes: string;
  width: number;
  height: number;
  x: number;
  y: number;
  w: number;
  rotate: number;
  z: number;
  enterDelay: number;
  fadeTop?: boolean;
};

/* Cartoon versions of nigiri from our menu (Nigiri: Salmon, Eel teriyaki & sesame, Shrimp boiled) */
const PIECES: Piece[] = [
  {
    key: "salmon",
    alt: "Salmon nigiri held with chopsticks",
    src: "/images/hero/nigiri-salmon-640.webp",
    srcSet: "/images/hero/nigiri-salmon-360.webp 360w, /images/hero/nigiri-salmon-640.webp 640w",
    sizes: "(min-width: 1024px) 14vw, 28vw",
    width: 640,
    height: 631,
    x: 28,
    y: 0,
    w: 44,
    rotate: 0,
    z: 3,
    enterDelay: 0,
    fadeTop: true,
  },
  {
    key: "eel",
    alt: "Eel teriyaki and sesame nigiri",
    src: "/images/hero/nigiri-eel-640.webp",
    srcSet: "/images/hero/nigiri-eel-360.webp 360w, /images/hero/nigiri-eel-640.webp 640w",
    sizes: "(min-width: 1024px) 16vw, 30vw",
    width: 640,
    height: 394,
    x: 13,
    y: 46,
    w: 48,
    rotate: -3,
    z: 2,
    enterDelay: 0.15,
  },
  {
    key: "soy",
    alt: "",
    src: "/images/hero/soy-dish-320.webp",
    srcSet: "/images/hero/soy-dish-180.webp 180w, /images/hero/soy-dish-320.webp 320w",
    sizes: "(min-width: 1024px) 8vw, 14vw",
    width: 320,
    height: 257,
    x: 70,
    y: 43,
    w: 22,
    rotate: 0,
    z: 1,
    enterDelay: 0.45,
  },
  {
    key: "shrimp",
    alt: "Boiled shrimp nigiri",
    src: "/images/hero/nigiri-shrimp-720.webp",
    srcSet: "/images/hero/nigiri-shrimp-400.webp 400w, /images/hero/nigiri-shrimp-720.webp 720w",
    sizes: "(min-width: 1024px) 18vw, 34vw",
    width: 720,
    height: 428,
    x: 19,
    y: 80,
    w: 54,
    rotate: 3,
    z: 2,
    enterDelay: 0.3,
  },
];

/* Callouts like the reference: ring on the piece, a line, then the ingredient */
const CALLOUTS = [
  { piece: "salmon", label: "Salmon", ax: 62, ay: 29 },
  { piece: "eel", label: "Rice & Nori", ax: 55, ay: 67 },
  { piece: "shrimp", label: "Shrimp", ax: 50, ay: 88 },
];

/* Rice grains around the sushi: x, y in stage units, size px, rotation */
const GRAINS = [
  { x: 12, y: 30, s: 15, img: 1, rot: 20 },
  { x: 86, y: 24, s: 14, img: 2, rot: -30 },
  { x: 5, y: 66, s: 13, img: 2, rot: 60 },
  { x: 92, y: 74, s: 14, img: 1, rot: -10 },
  { x: 10, y: 103, s: 13, img: 1, rot: 80 },
  { x: 84, y: 106, s: 12, img: 2, rot: 30 },
];

const pct = (units: number) => `${(units / STAGE_H) * 100}%`;

type Vars = CSSProperties & Record<`--${string}`, string | number>;

export default function HeroSection() {
  const { loaded, onLoad, onError, setNode } = useImageLoaded();

  /* Wait for the sushi pictures (and the sea view) so the entrance plays smoothly */
  const loadedPieces = useRef(new Set<string>());
  const [piecesReady, setPiecesReady] = useState(false);
  const [timedOut, setTimedOut] = useState(false);
  const markPiece = useCallback((key: string) => {
    loadedPieces.current.add(key);
    if (loadedPieces.current.size >= PIECES.length) setPiecesReady(true);
  }, []);
  useEffect(() => {
    const t = window.setTimeout(() => setTimedOut(true), 2500);
    return () => window.clearTimeout(t);
  }, []);
  const ready = (piecesReady && loaded) || timedOut;

  return (
    <section
      id="hero"
      aria-labelledby="section-heading-hero"
      className="hero-wave-edge group/block relative z-10 w-full h-svh min-h-[640px] overflow-hidden flex flex-col bg-[#0B203B]"
      data-layout="hero"
      data-next-layout="textmedia"
      data-position="1"
      data-hero-ready={ready ? "true" : undefined}
    >
      <SkeletonOverlay loaded={loaded} variant="dark" />

      {/* Our sea view, redrawn in the same cartoon style as the sushi */}
      <div className="absolute -inset-6">
        <img
          ref={setNode}
          alt="Blue Fish Port Ghalib Marina Waterfront"
          src="/images/hero/hero-cartoon.webp"
          fetchPriority="high"
          className={`hero-bg w-full h-full object-cover transition-opacity duration-700 ${loaded ? "opacity-100" : "opacity-0"}`}
          onLoad={onLoad}
          onError={onError}
        />
      </div>
      <div className="hero-scrim absolute inset-0 pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 flex-1 w-full max-w-7xl 2xl:max-w-[1720px] mx-auto px-5 sm:px-6 lg:px-8 2xl:px-16 pt-24 pb-4 flex flex-col items-center justify-center gap-8 sm:gap-10 lg:grid lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-12 lg:pb-6">
        <header id="section-heading-hero" className="hero-text-pool relative text-center lg:text-left">
          <h1 className="text-center lg:text-left text-[clamp(1.1rem,6.6vw,3.75rem)] lg:text-[clamp(1.9rem,2.85vw,3.25rem)] text-white uppercase tracking-[0.1em] sm:tracking-[0.15em] font-normal leading-tight whitespace-nowrap [text-shadow:0_2px_24px_rgba(2,10,24,0.45)]">
            SUSHI<span className="text-[#0084D1] mx-0.5 sm:mx-1">•</span>SEAFOOD
            <span className="text-[#0084D1] mx-0.5 sm:mx-1">•</span>SEAVIEW
          </h1>
          <p
            className="text-center lg:text-left text-lg lg:text-2xl whitespace-pre-line text-white tracking-[0.15em] mt-4 font-normal font-arapey"
            style={{ fontFamily: "var(--font-arapey), Georgia, serif" }}
          >
            {siteConfig.heroSubtitle}
          </p>
        </header>

        <div className="hero-group">
          <div className="hero-glow" aria-hidden="true" />
          <div className="hero-stage">
            {PIECES.map((p) => (
              <div
                key={p.key}
                className="absolute"
                style={{ left: `${p.x}%`, top: pct(p.y), width: `${p.w}%`, zIndex: p.z }}
              >
                <div className="hero-enter" style={{ "--enter-delay": `${p.enterDelay}s` } as Vars}>
                  <div className="hero-shadow">
                    <img
                      ref={(node) => {
                        if (node?.complete) markPiece(p.key);
                      }}
                      src={p.src}
                      srcSet={p.srcSet}
                      sizes={p.sizes}
                      width={p.width}
                      height={p.height}
                      alt={p.alt}
                      loading="eager"
                      decoding="async"
                      draggable={false}
                      onLoad={() => markPiece(p.key)}
                      onError={() => markPiece(p.key)}
                      className="hero-piece select-none"
                      style={{
                        rotate: p.rotate ? `${p.rotate}deg` : undefined,
                        /* chopsticks fade in from above, as if they come from out of frame */
                        maskImage: p.fadeTop ? "linear-gradient(to bottom, transparent 0%, #000 24%)" : undefined,
                        WebkitMaskImage: p.fadeTop ? "linear-gradient(to bottom, transparent 0%, #000 24%)" : undefined,
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}

            {/* Rice grains */}
            {GRAINS.map((g, i) => (
              <div
                key={i}
                aria-hidden="true"
                className="absolute pointer-events-none"
                style={{ left: `${g.x}%`, top: pct(g.y), zIndex: 6 }}
              >
                <div className="hero-enter" style={{ "--enter-delay": `${0.5 + i * 0.06}s` } as Vars}>
                  <img
                    src={`/images/hero/rice-grain-${g.img}.webp`}
                    alt=""
                    width={48}
                    height={46}
                    loading="eager"
                    decoding="async"
                    draggable={false}
                    className="hero-grain select-none"
                    style={{ "--s": `${g.s}px`, "--rot": `${g.rot}deg` } as Vars}
                  />
                </div>
              </div>
            ))}

            {/* Callouts: ring on the piece, line out to the word in the label column */}
            {CALLOUTS.map((c, i) => (
              <div
                key={c.piece}
                aria-hidden="true"
                className="absolute pointer-events-none"
                style={{ left: `${c.ax}%`, top: pct(c.ay), right: "calc(-1 * var(--gutter))", zIndex: 7 }}
              >
                <div className="-translate-y-1/2 flex items-center">
                  <span
                    className="hero-callout-dot -ml-2.5 shrink-0 size-5 lg:size-6 rounded-full border-[3px] border-white bg-[#0084D1]/25 shadow-[0_0_0_2px_#0B203B,0_3px_8px_rgba(2,10,24,0.45)]"
                    style={{ "--dot-delay": `${1 + i * 0.2}s` } as Vars}
                  />
                  <span
                    className="hero-callout-line h-[3px] flex-1 rounded-full bg-white shadow-[0_0_0_1.5px_#0B203B]"
                    style={{ "--line-delay": `${1.15 + i * 0.2}s` } as Vars}
                  />
                  <span
                    className="hero-callout-label -ml-px w-[var(--gutter)] shrink-0"
                    style={{ "--label-delay": `${1.6 + i * 0.2}s` } as Vars}
                  >
                    <span className="inline-block rounded-full border-2 border-[#0B203B] bg-white px-2.5 sm:px-3 py-0.5 text-[#0B203B] text-sm sm:text-base xl:text-xl leading-snug tracking-wide whitespace-nowrap shadow-[0_3px_0_#0B203B,0_6px_14px_rgba(2,10,24,0.35)]">
                      {c.label}
                    </span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* === WAVE BOTTOM EDGE ===
          The hero is cut in the same wave shape (.hero-wave-edge mask in globals.css),
          so the film section underneath shows through it. This keeps the wave's space. */}
      <div aria-hidden="true" className="relative h-20 shrink-0" style={{ marginTop: "-2px" }} />
    </section>
  );
}
