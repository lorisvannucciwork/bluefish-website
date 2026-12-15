"use client";

import { useState, useEffect, useRef, type CSSProperties } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/ui/Logo";
import SocialLinks from "@/components/ui/SocialLinks";
import { siteConfig } from "@/data/siteConfig";

interface NavbarProps {
  variant?: "transparent" | "solid";
}

/* One cherry-blossom petal, pointing up from the flower's centre */
const PETAL = "M0,-1.5 C-5,-4 -7,-10 -3.2,-13.2 L0,-11.2 L3.2,-13.2 C7,-10 5,-4 0,-1.5 Z";

/* The phone menu's sakura branch lives through the four seasons on a loop
   (timings in globals.css, "Phone menu scene"). Everything below is drawn in
   the branch's 230 x 130 units. */

/* Flowers on the branch: place, size, turn, when they pop in on opening (pop)
   and when they start shedding their petals (bd), in seconds */
const BLOSSOMS = [
  { x: 30, y: 40, s: 1.05, r: 0, pop: 0.55, bd: 0 },
  { x: 74, y: 28, s: 1.2, r: 18, pop: 0.7, bd: 0.9 },
  { x: 66, y: 66, s: 0.85, r: -20, pop: 0.8, bd: 1.7 },
  { x: 120, y: 30, s: 0.95, r: -12, pop: 0.9, bd: 0.4 },
  { x: 142, y: 66, s: 1.1, r: 30, pop: 1.0, bd: 2.3 },
  { x: 184, y: 42, s: 0.8, r: 12, pop: 1.1, bd: 1.3 },
];
/* How long after its flower starts shedding each of the five petals lets go */
const PETAL_LAG = [0, 0.45, 0.2, 0.8, 0.6];

/* A flower bud (pink tip in a green cup), seen before each flower opens again */
const BUD = "M0,2.6 C-3,0.8 -3.4,-3.4 0,-6.4 C3.4,-3.4 3,0.8 0,2.6 Z";
const BUD_CUP = "M-2.7,1.2 C-1.6,4 1.6,4 2.7,1.2 C1,2.4 -1,2.4 -2.7,1.2 Z";

/* A cherry leaf growing up from its stalk at 0,0: two halves with a thin vein between */
const LEAF = "M-0.35,-0.4 C-4.9,-3.6 -5.9,-10.4 -0.35,-16.2 Z M0.35,-0.4 C4.9,-3.6 5.9,-10.4 0.35,-16.2 Z";
/* Leaves along the branch: place, angle (0 = up), size, autumn colour, start delay (s) */
const LEAVES = [
  { x: 14, y: 43.5, a: -50, s: 0.95, autumn: "#D8462B", ld: 0 },
  { x: 50, y: 36, a: 160, s: 1, autumn: "#E9892F", ld: 0.6 },
  { x: 100, y: 29.6, a: 20, s: 0.9, autumn: "#E8B23A", ld: 0.25 },
  { x: 146, y: 24.5, a: 200, s: 1, autumn: "#D8462B", ld: 0.9 },
  { x: 180, y: 15, a: -20, s: 0.85, autumn: "#E9892F", ld: 0.4 },
  { x: 112, y: 50.4, a: 210, s: 0.95, autumn: "#D8462B", ld: 1.2 },
  { x: 129, y: 60.5, a: 60, s: 0.9, autumn: "#E8B23A", ld: 0.7 },
  { x: 165, y: 33.5, a: 150, s: 0.85, autumn: "#E9892F", ld: 1.4 },
  { x: 51, y: 55, a: -100, s: 0.9, autumn: "#D8462B", ld: 0.15 },
];

/* Mist bands across the sun, in the sun box's 220 x 170 units; drift = how far into its slow sway each starts */
const MIST = [
  { x: 14, y: 54, w: 78, h: 11, o: 0.9, from: "-40px", d: 0.5, drift: "-2s" },
  { x: 34, y: 92, w: 150, h: 13, o: 1, from: "40px", d: 0.6, drift: "-8s" },
  { x: 88, y: 111, w: 132, h: 12, o: 1, from: "-40px", d: 0.7, drift: "-14s" },
  { x: 150, y: 38, w: 70, h: 10, o: 0.9, from: "40px", d: 0.8, drift: "-19s" },
];

/* A flat-bottomed woodblock-print cloud (120 x 40) and its inner lines */
const CLOUD = "M8,34 C2,34 2,26 9,25 C9,17 19,13 26,18 C29,8 44,5 51,13 C56,4 73,4 77,14 C83,9 95,11 95,20 C104,19 110,26 105,32 C104,33.5 102,34 100,34 Z";
const CLOUD_LINES = "M24,27 C30,23 38,23 43,27 M60,22 C66,17 75,18 79,23";
/* Clouds drifting with the wind: height in the band, width (px), resting place, crossing time, head start (s) */
const CLOUDS = [
  { top: "4%", w: 118, left: "16vw", dur: 38, delay: -17 },
  { top: "36%", w: 84, left: "58vw", dur: 50, delay: -31 },
  { top: "72%", w: 138, left: "4vw", dur: 64, delay: -26 },
];

/* A red-crowned crane's raised wing, from the shoulder (y = 23) up, and its black trailing edge */
const CRANE_WING = "M30,23 C28,13 28.5,3 31,-6 L33,-4 L34.6,-5.2 L35.8,-2.6 L37.6,-3 L38.4,0 C40.6,7 41,16 40,23 Z";
const CRANE_WING_EDGE = "M38.4,0 C40.6,7 41,16 40,23 L37.4,23 C38.2,16 37.8,8 36.2,1.4 Z";

/* Weather, spread across the screen: left (%), size or speed, delay, fall (vh), sway (px) */
const SNOW = Array.from({ length: 16 }, (_, i) => ({
  x: (i * 61 + 7) % 100,
  size: 3 + ((i * 7) % 4),
  d: ((i * 0.37) % 2.2).toFixed(2),
  fall: 52 + ((i * 13) % 30),
  sway: (i % 2 ? -1 : 1) * (8 + ((i * 5) % 14)),
}));
const RAIN = Array.from({ length: 26 }, (_, i) => ({
  x: (i * 37 + 5) % 100,
  d: ((i * 0.29) % 0.7).toFixed(2),
}));
const RAINBOW = ["#F4A3A3", "#F8C48E", "#F5E39A", "#B5DDA4", "#A7CFEF", "#C6B6E6"];

/* A crane flying left, about 60 x 30 units; its wings beat from the shoulder */
function Crane({ x, y, s, lag }: { x: number; y: number; s: number; lag: number }) {
  const beat = { "--lag": `${lag}s` } as CSSProperties;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <g>
        <g className="menu-wing menu-wing-far" style={beat}>
          <path d={CRANE_WING} transform="translate(3,-1.5)" fill="#DCE7F2" />
          <path d={CRANE_WING_EDGE} transform="translate(3,-1.5)" fill="#0B203B" />
        </g>
        <path d="M44,25.4 L60,27.4 M44,26.4 L59,29" stroke="#0B203B" strokeWidth="0.9" strokeLinecap="round" />
        <path d="M24,24 C28,20.4 40,20.4 46,24 C40,27.6 29,27.8 24,24 Z" fill="#FFFFFF" stroke="#0B203B" strokeWidth="0.8" />
        <path d="M43,22.8 C47,22.4 50,23.4 51.6,25 C48,25.6 45,25.4 43,25 Z" fill="#0B203B" />
        <path d="M25.5,23.4 C20,22.4 14,21.4 9.6,21" fill="none" stroke="#0B203B" strokeWidth="1.9" strokeLinecap="round" />
        <circle cx="8.6" cy="20.9" r="1.7" fill="#0B203B" />
        <circle cx="8.9" cy="19.6" r="0.85" fill="#D9472B" />
        <path d="M7.2,21.3 L1.5,22.6" stroke="#C68B59" strokeWidth="1.1" strokeLinecap="round" />
        <g className="menu-wing" style={beat}>
          <path d={CRANE_WING} fill="#FFFFFF" stroke="#0B203B" strokeWidth="0.8" strokeLinejoin="round" />
          <path d={CRANE_WING_EDGE} fill="#0B203B" />
        </g>
      </g>
    </g>
  );
}

/* A wave line 4320 units long (three screen widths of 1440) at height y, a crest
   or trough every `step` units. All three repeat within 1440 units, so sliding
   a layer by two screen widths loops seamlessly. */
function wave(y: number, step: number, rise: number) {
  let d = `M0,${y} Q${step / 2},${y - rise} ${step},${y}`;
  for (let x = step * 2; x <= 4320; x += step) d += ` T${x},${y}`;
  return d;
}
const SEA_BACK = wave(40, 360, 32);
const SEA_MID = wave(72, 240, 24);
const SEA_FRONT = wave(98, 720, 24);

export default function Navbar({ variant = "transparent" }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);
  const menuPanelRef = useRef<HTMLDivElement>(null);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMobileMenuOpen(false);
  }

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
      document.body.setAttribute("data-mobile-menu-open", "true");
      window.dispatchEvent(new CustomEvent("mobile-menu-toggle", { detail: { open: true } }));
    } else {
      document.body.style.overflow = "";
      document.body.removeAttribute("data-mobile-menu-open");
      window.dispatchEvent(new CustomEvent("mobile-menu-toggle", { detail: { open: false } }));
    }
    return () => {
      document.body.style.overflow = "";
      document.body.removeAttribute("data-mobile-menu-open");
      window.dispatchEvent(new CustomEvent("mobile-menu-toggle", { detail: { open: false } }));
    };
  }, [mobileMenuOpen]);

  /* The menu scene's animations freeze while the menu is closed (globals.css).
     Start them all again from the beginning, in full bloom, each time it opens.
     Wait two frames so the panel is visible first: animations started while it
     is still hidden stay on the main thread instead of the graphics chip. */
  useEffect(() => {
    const panel = menuPanelRef.current;
    if (!mobileMenuOpen || !panel) return;
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => {
        for (const animation of panel.getAnimations({ subtree: true })) {
          if ("animationName" in animation) animation.currentTime = 0;
        }
      });
    });
    return () => cancelAnimationFrame(frame);
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const isSolid = variant === "solid" || isScrolled;

  const normalizePath = (path?: string | null) => (path ? path.replace(/\/+$/, "") || "/" : "/");
  const isLinkActive = (href: string) => {
    const current = normalizePath(pathname);
    const target = normalizePath(href);
    if (target === "/") {
      return current === "/";
    }
    return current === target || current.startsWith(target + "/");
  };

  return (
    <>
      <div
        className={`fixed top-0 left-0 z-[60] w-full transition-all duration-300 ${
          mobileMenuOpen
            ? "bg-transparent py-4 text-[#0B203B]"
            : isSolid
            ? "bg-white/95 backdrop-blur-md border-b border-[#0084D1]/15 shadow-sm py-3 text-[#0B203B]"
            : "bg-transparent py-5 text-white"
        }`}
      >
        <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-x-8">
            <Logo
              variant={
                mobileMenuOpen
                  ? "header-scrolled"
                  : isSolid
                  ? "header-scrolled"
                  : "header-transparent"
              }
              className={mobileMenuOpen ? "invisible opacity-0" : "opacity-100"}
            />

            <nav className="hidden min-[1100px]:flex items-center">
              <ul
                className={`flex items-center gap-x-8 text-base lg:text-lg tracking-[0.1em] font-normal transition-colors ${
                  isSolid ? "text-[#0B203B]/90" : "text-white/90"
                }`}
              >
                {siteConfig.navLinks.map((link) => {
                  const isActive = isLinkActive(link.href);
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className={`transition-colors duration-200 ${
                          isActive
                            ? "text-[#0084D1] font-semibold"
                            : isSolid
                            ? "hover:text-[#0084D1]"
                            : "hover:text-white/70"
                        }`}
                      >
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden min-[1100px]:flex items-center">
              <SocialLinks variant={isSolid ? "header-scrolled" : "header-transparent"} />
            </div>

            {/* The Delivery page puts its bag here when the guest hides the order bar (DeliveryBag.tsx) */}
            <div id="bag-nav-slot" className="flex items-center empty:hidden" />

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              className={`min-[1100px]:hidden relative z-50 cursor-pointer p-2 flex flex-col items-center justify-center gap-1.5 transition-colors duration-300 ${
                mobileMenuOpen
                  ? "text-[#0B203B] hover:text-[#C68B59]"
                  : isSolid
                  ? "text-[#0B203B] hover:text-[#0084D1]"
                  : "text-white hover:text-white/80 drop-shadow-sm"
              }`}
              type="button"
            >
              <span
                className={`w-6 h-[2px] bg-current rounded-full transition-all duration-300 ease-out origin-center ${
                  mobileMenuOpen ? "rotate-45 translate-y-[8px]" : ""
                }`}
              />
              <span
                className={`w-6 h-[2px] bg-current rounded-full transition-all duration-200 ease-out ${
                  mobileMenuOpen ? "opacity-0 scale-x-0" : ""
                }`}
              />
              <span
                className={`w-6 h-[2px] bg-current rounded-full transition-all duration-300 ease-out origin-center ${
                  mobileMenuOpen ? "-rotate-45 -translate-y-[8px]" : ""
                }`}
              />
            </button>
          </div>
        </header>
      </div>

      <div
        ref={menuPanelRef}
        data-menu-open={mobileMenuOpen ? "true" : undefined}
        className={`menu-panel fixed inset-0 z-[55] min-[1100px]:hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden bg-[#FAF6F0] ${
          mobileMenuOpen
            ? "opacity-100 pointer-events-auto translate-y-0 visible"
            : "opacity-0 pointer-events-none -translate-y-4 invisible"
        }`}
      >
        {/* The sky behind the links changes with the seasons: deeper blue in summer,
            a summer shower and a rainbow, warm in autumn, grey with snow in winter.
            Animations live in globals.css (.menu-*). */}
        <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#D6EBFA_0%,#E6F2FA_32%,#FAF6F0_64%)]" />
          <div className="menu-sky menu-sky-summer absolute inset-x-0 top-0 h-[64%] bg-[linear-gradient(to_bottom,#BCDFF7_0%,#BCDFF700_100%)]" />
          <div className="menu-sky menu-sky-autumn absolute inset-x-0 top-0 h-[64%] bg-[linear-gradient(to_bottom,#F7D8BF_0%,#F7D8BF00_100%)]" />
          <div className="menu-sky menu-sky-winter absolute inset-x-0 top-0 h-[64%] bg-[linear-gradient(to_bottom,#CBD5E0_0%,#E2E7EE_52%,#E2E7EE00_100%)]" />

          <svg
            viewBox="0 0 400 200"
            className="menu-rainbow absolute left-1/2 top-[7%] w-[135%] -translate-x-1/2 [mask-image:linear-gradient(to_bottom,#000_40%,transparent_78%)]"
          >
            {RAINBOW.map((color, k) => {
              const r = 180 - k * 6.5;
              return (
                <path key={color} d={`M${200 - r},200 A${r},${r} 0 0 1 ${200 + r},200`} fill="none" stroke={color} strokeWidth="6.8" />
              );
            })}
          </svg>

          {RAIN.map((drop, i) => (
            <span
              key={i}
              className="menu-drop absolute top-0 h-[28px] w-[1.5px] rounded-full"
              style={{ left: `${drop.x}%`, "--d": `${drop.d}s` } as CSSProperties}
            />
          ))}

          {SNOW.map((flake, i) => (
            <span
              key={i}
              className="menu-flake absolute top-0 rounded-full bg-white"
              style={
                {
                  left: `${flake.x}%`,
                  width: flake.size,
                  height: flake.size,
                  "--d": `${flake.d}s`,
                  "--fall": `${flake.fall}vh`,
                  "--sway": `${flake.sway}px`,
                } as CSSProperties
              }
            />
          ))}
        </div>

        <div className="absolute inset-0 overflow-x-hidden overflow-y-auto overscroll-contain">
          <div className="min-h-full flex flex-col justify-between">
            {/* Woodblock-print scene above the links. It scrolls with the links, so it never
                covers them, and it is clipped at the screen's sides. Back to front: the red sun
                crossed by mist, drifting clouds, a flock of cranes, and the sakura branch. */}
            <div aria-hidden="true" className="relative shrink-0 h-[clamp(130px,calc(36svh-80px),230px)] overflow-x-clip pointer-events-none">
              <div className="absolute -right-7 top-[48px] aspect-[220/170] h-[calc(100%-44px)]">
                {/* The sun rises, breathes, climbs higher and turns golden in summer,
                    then sinks low and pale in winter */}
                <div className="menu-sun-rise absolute inset-0">
                  <div className="menu-sun-season absolute inset-0">
                    <div className="menu-sun-halo absolute left-[17.27%] top-[-1.18%] h-[94.12%] w-[72.73%] rounded-full bg-[radial-gradient(closest-side,#F7A27CE6_70%,#F7A27C00_100%)]" />
                    <div className="menu-sun-glow absolute left-[27.27%] top-[11.76%] h-[68.24%] w-[52.73%]">
                      <div className="absolute inset-0 rounded-full bg-[radial-gradient(65%_65%_at_45%_40%,#F4835A_0%,#D9472B_100%)]" />
                      <div className="menu-sun-summer absolute inset-0 rounded-full bg-[#F6A548]" />
                      <div className="menu-sun-winter absolute inset-0 rounded-full bg-[#F4D2C3]" />
                    </div>
                  </div>
                </div>
                {MIST.map((m, k) => (
                  <div
                    key={k}
                    className="menu-mist-in absolute"
                    style={
                      {
                        left: `${((m.x / 220) * 100).toFixed(2)}%`,
                        top: `${((m.y / 170) * 100).toFixed(2)}%`,
                        width: `${((m.w / 220) * 100).toFixed(2)}%`,
                        height: `${((m.h / 170) * 100).toFixed(2)}%`,
                        "--from": m.from,
                        "--d": `${m.d}s`,
                      } as CSSProperties
                    }
                  >
                    <div
                      className="menu-mist-drift h-full w-full rounded-full bg-[#FBF6EF]"
                      style={{ opacity: m.o, "--drift-delay": m.drift } as CSSProperties}
                    />
                  </div>
                ))}
              </div>

              {/* Clouds drift right with the wind and turn grey for the summer shower */}
              {CLOUDS.map((c, k) => (
                <div
                  key={k}
                  className="menu-cloud absolute"
                  style={
                    {
                      top: c.top,
                      left: "var(--left)",
                      width: c.w,
                      "--left": c.left,
                      "--cloud-dur": `${c.dur}s`,
                      "--cloud-delay": `${c.delay}s`,
                    } as CSSProperties
                  }
                >
                  <svg viewBox="0 0 120 40" className="block h-auto w-full">
                    <path d={CLOUD} fill="#FFFDF8" stroke="#C3D6E8" strokeWidth="1.2" strokeLinejoin="round" />
                    <path className="menu-cloud-rain" d={CLOUD} fill="#D2DBE5" stroke="#AFC0D1" strokeWidth="1.2" strokeLinejoin="round" />
                    <path d={CLOUD_LINES} fill="none" stroke="#C9DAEA" strokeWidth="1" strokeLinecap="round" />
                  </svg>
                </div>
              ))}

              {/* Three red-crowned cranes fly across, past the sun: a few wing beats, then a glide */}
              <div className="menu-flock absolute top-[24%] w-[190px]" style={{ left: "var(--left)", "--left": "40vw" } as CSSProperties}>
                <svg viewBox="0 0 170 72" overflow="visible" className="block h-auto w-full">
                  <Crane x={0} y={30} s={1} lag={0} />
                  <Crane x={64} y={8} s={0.8} lag={-0.35} />
                  <Crane x={114} y={24} s={0.66} lag={-0.8} />
                </svg>
              </div>

              {/* The sakura branch through the year: full bloom, the wind takes the petals,
                  leaves grow, turn red and gold and fall, snow settles, buds open again */}
              <svg viewBox="0 0 230 130" overflow="visible" className="absolute left-0 top-[22px] h-[calc(100%-40px)] w-auto">
                <g className="menu-sway">
                  <g>
                    <g fill="none" stroke="#4A3637" strokeLinecap="round">
                      <path className="menu-draw" pathLength={1} d="M-6,46 C30,40 60,30 96,30 C130,30 160,22 196,10" strokeWidth="5" />
                      <path className="menu-draw" pathLength={1} style={{ "--d": "0.45s" } as CSSProperties} d="M88,31 C104,44 118,58 142,66" strokeWidth="3" />
                      <path className="menu-draw" pathLength={1} style={{ "--d": "0.6s" } as CSSProperties} d="M150,22 C160,30 168,38 184,42" strokeWidth="2.2" />
                      <path className="menu-draw" pathLength={1} style={{ "--d": "0.35s" } as CSSProperties} d="M40,40 C46,52 54,60 66,66" strokeWidth="2.2" />
                    </g>
                    <g className="menu-snowcap" fill="none" stroke="#FFFFFF" strokeLinecap="round">
                      <path d="M-6,43.4 C30,37.4 60,27.4 96,27.4 C130,27.4 160,19.4 196,7.4" strokeWidth="2.4" />
                      <path d="M90,29.6 C104,42 118,55.6 142,63.6" strokeWidth="1.6" />
                      <path d="M151,20.2 C160,28 168,36 184,40" strokeWidth="1.4" />
                    </g>
                    <circle className="menu-pop" style={{ "--d": "1.2s" } as CSSProperties} cx="196" cy="10" r="3.4" fill="#F3A7BA" />
                    <circle className="menu-pop" style={{ "--d": "0.85s" } as CSSProperties} cx="104" cy="44" r="2.8" fill="#F3A7BA" />

                    {LEAVES.map((leaf, i) => (
                      <g key={i} transform={`translate(${leaf.x},${leaf.y})`}>
                        <g
                          className="menu-leaf"
                          style={
                            {
                              "--a": `${leaf.a}deg`,
                              "--s": leaf.s,
                              "--ld": `${leaf.ld}s`,
                              "--fx": `${40 + ((i * 23) % 90)}px`,
                              "--fy": `${220 + ((i * 37) % 120)}px`,
                            } as CSSProperties
                          }
                        >
                          <path d={LEAF} fill="#7AAA55" />
                          <path className="menu-leaf-autumn" d={LEAF} fill={leaf.autumn} />
                        </g>
                      </g>
                    ))}

                    {/* Each petal is its own shape, so the wind can carry it off its flower */}
                    {BLOSSOMS.map((b, i) => (
                      <g key={i} transform={`translate(${b.x},${b.y})`} style={{ "--bd": `${b.bd}s` } as CSSProperties}>
                        <g className="menu-pop" style={{ "--d": `${b.pop}s` } as CSSProperties}>
                          <g className="menu-bloom">
                            {[0, 72, 144, 216, 288].map((a, k) => (
                              <g
                                key={a}
                                className="menu-shed"
                                style={
                                  {
                                    "--pd": `${b.bd + PETAL_LAG[k]}s`,
                                    "--fx": `${110 + ((i * 37 + k * 53) % 130)}px`,
                                    "--fy": `${160 + ((i * 29 + k * 41) % 150)}px`,
                                    "--fr": `${(k % 2 ? -1 : 1) * (280 + ((i * 31 + k * 17) % 260))}deg`,
                                  } as CSSProperties
                                }
                              >
                                <path d={PETAL} transform={`scale(${b.s}) rotate(${b.r + a})`} fill="#F9CAD5" stroke="#E79AAE" strokeWidth="0.7" />
                              </g>
                            ))}
                            <g transform={`scale(${b.s}) rotate(${b.r})`}>
                              <circle r="2.6" fill="#DE5F7C" />
                              {[36, 108, 180, 252, 324].map((a) => (
                                <circle key={a} r="0.9" cx="0" cy="-4.8" transform={`rotate(${a})`} fill="#B93A55" />
                              ))}
                            </g>
                          </g>
                        </g>
                        <g transform={`rotate(${b.r}) scale(${b.s})`}>
                          <g className="menu-bud">
                            <path d={BUD} fill="#F3A7BA" stroke="#E08AA2" strokeWidth="0.6" />
                            <path d={BUD_CUP} fill="#7AAA55" />
                          </g>
                        </g>
                      </g>
                    ))}
                  </g>
                </g>
              </svg>
            </div>

            <div className="relative z-10 px-6 sm:px-10 py-4 sm:py-6 my-auto space-y-8 flex flex-col items-center justify-center text-center">
              {siteConfig.navLinks.map((link, idx) => {
                const isActive = isLinkActive(link.href);

                return (
                  <div
                    key={link.href}
                    className="transform transition-all duration-500 ease-out text-center"
                    style={{
                      transitionDelay: mobileMenuOpen ? `${120 + idx * 100}ms` : "0ms",
                      transform: mobileMenuOpen ? "translateY(0)" : "translateY(16px)",
                      opacity: mobileMenuOpen ? 1 : 0,
                    }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="group block text-center"
                    >
                      <span
                        className={`block font-sans text-5xl sm:text-6xl tracking-[0.02em] leading-none transition-all duration-300 group-hover:scale-105 text-center ${
                          isActive
                            ? "text-[#0084D1]"
                            : "text-[#0B203B] group-hover:text-[#C68B59]"
                        }`}
                      >
                        {link.label}
                      </span>
                    </Link>
                  </div>
                );
              })}
            </div>

            {/* The sea: Mount Fuji and cartoon waves in the brand blues rise as the menu
                opens; the waves keep rolling and the water sparkles. */}
            <div
              className="relative z-10 mt-4 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
              style={{
                transitionDelay: mobileMenuOpen ? "380ms" : "0ms",
                transform: mobileMenuOpen ? "translateY(0)" : "translateY(36px)",
                opacity: mobileMenuOpen ? 1 : 0,
              }}
            >
              {/* Mount Fuji on the horizon, half hidden by the waves. Its snow thins out in
                  summer and reaches far down the slopes in winter. */}
              <svg
                aria-hidden="true"
                viewBox="0 0 240 80"
                className="menu-fuji relative mx-auto -mb-5 sm:-mb-9 block w-[190px] sm:w-[300px]"
              >
                <path
                  d="M0,80 C44,62 72,40 96,18 L104,12 L136,12 L144,18 C168,40 196,62 240,80 Z"
                  fill="#9FC4E3"
                />
                <path
                  className="menu-fuji-winter"
                  d="M96,18 L104,12 L136,12 L144,18 C154,28 164,38 176,48 L166,44 L158,52 L148,43 L138,52 L128,42 L118,52 L108,42 L98,51 L88,44 L76,48 C84,38 90,28 96,18 Z"
                  fill="#FFFFFF"
                />
                <path
                  className="menu-fuji-snow"
                  d="M96,18 L104,12 L136,12 L144,18 C150,24 156,30 161,35 L152,31 L144,37 L134,29 L124,37 L114,29 L104,36 L94,30 L80,35 C86,29 91,23 96,18 Z"
                  fill="#FFFFFF"
                />
              </svg>
              {/* Three layers of waves, each three screens wide, sliding by two screens */}
              <div aria-hidden="true" className="relative h-12 w-full overflow-hidden sm:h-20">
                <svg viewBox="0 0 4320 120" preserveAspectRatio="none" className="menu-wave menu-wave-back absolute inset-y-0 left-0 h-full w-[300%]">
                  <path fill="#BFE1F6" d={`${SEA_BACK} V121 H0 Z`} />
                </svg>
                <svg viewBox="0 0 4320 120" preserveAspectRatio="none" className="menu-wave menu-wave-mid absolute inset-y-0 left-0 h-full w-[300%]">
                  <path fill="#0084D1" d={`${SEA_MID} V121 H0 Z`} />
                  <path
                    d={SEA_MID}
                    fill="none"
                    stroke="#FFFFFF"
                    strokeOpacity="0.55"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
                <svg viewBox="0 0 4320 120" preserveAspectRatio="none" className="menu-wave menu-wave-front absolute inset-y-0 left-0 h-full w-[300%]">
                  <path fill="#0B203B" d={`${SEA_FRONT} V121 H0 Z`} />
                </svg>
              </div>

              <div className="relative -mt-px bg-[#0B203B] px-6 sm:px-10 pt-1 sm:pt-3 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
                {/* little glints on the water */}
                <div aria-hidden="true" className="absolute inset-x-0 top-0 h-16 pointer-events-none">
                  {[
                    { l: "12%", t: 10, d: "0s" },
                    { l: "28%", t: 34, d: "1.3s" },
                    { l: "71%", t: 14, d: "0.6s" },
                    { l: "86%", t: 40, d: "2s" },
                    { l: "50%", t: 4, d: "2.6s" },
                  ].map((g, k) => (
                    <span
                      key={k}
                      className="menu-glint absolute size-1 rounded-full bg-white"
                      style={{ left: g.l, top: g.t, "--d": g.d } as CSSProperties}
                    />
                  ))}
                </div>

                <div className="relative flex flex-col-reverse sm:flex-row items-center justify-between gap-4">
                  <div className="menu-rise" style={{ "--d": "1.05s" } as CSSProperties}>
                    <SocialLinks variant="footer" />
                  </div>

                  {/* The white logo lives here while the menu is open */}
                  <div className="menu-rise flex flex-col items-center sm:items-end" style={{ "--d": "0.85s" } as CSSProperties}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/logo-hero.webp"
                      alt="Blue Fish"
                      width={753}
                      height={331}
                      loading="lazy"
                      decoding="async"
                      className="h-11 sm:h-14 w-auto"
                    />
                    <div className="font-montserrat text-[10px] tracking-[0.2em] text-[#C68B59] uppercase mt-1 font-medium">
                      Sushi • Seafood • Seaview
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
