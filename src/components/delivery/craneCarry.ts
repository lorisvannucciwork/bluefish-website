// When a guest hides the order bar, a red-crowned crane (the same bird as in the phone
// menu) swoops down, catches the cloth bundle as it hops off the bar, carries it up and
// sets it down in the top bar next to the menu button, then flies off.
// One-off animations of about 2 seconds, on transform and opacity only. The caller
// skips all of this for reduced-motion users.

type Point = { x: number; y: number };
type Segment = { p: [Point, Point, Point, Point]; ms: number; ease: (t: number) => number };

/* The crane from the phone menu (Navbar.tsx), drawn facing left: a raised wing from the
   shoulder (y = 23) up, and its black trailing edge. */
const WING = "M30,23 C28,13 28.5,3 31,-6 L33,-4 L34.6,-5.2 L35.8,-2.6 L37.6,-3 L38.4,0 C40.6,7 41,16 40,23 Z";
const WING_EDGE = "M38.4,0 C40.6,7 41,16 40,23 L37.4,23 C38.2,16 37.8,8 36.2,1.4 Z";
const VIEW = { x: -2, y: -12, w: 66, h: 64 }; // room for the wings above and below the body
const BEAK = { x: 1.5, y: 22.6 }; // tip of the beak, bird facing left
const MIRROR = 62; // facing right, every x becomes 62 - x
const GRIP = 0.3; // the beak holds the knot, 30% down from the top of the bundle

function craneMarkup(facingRight: boolean) {
  const wing = (far: boolean) =>
    `<g data-wing style="transform-box:fill-box;transform-origin:50% 100%">` +
    (far
      ? `<path d="${WING}" transform="translate(3,-1.5)" fill="#DCE7F2"/><path d="${WING_EDGE}" transform="translate(3,-1.5)" fill="#0B203B"/>`
      : `<path d="${WING}" fill="#FFFFFF" stroke="#0B203B" stroke-width="0.8" stroke-linejoin="round"/><path d="${WING_EDGE}" fill="#0B203B"/>`) +
    `</g>`;
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}" width="100%" height="100%" overflow="visible">` +
    `<g${facingRight ? ` transform="translate(${MIRROR},0) scale(-1,1)"` : ""}>` +
    wing(true) +
    `<path d="M44,25.4 L60,27.4 M44,26.4 L59,29" stroke="#0B203B" stroke-width="0.9" stroke-linecap="round"/>` +
    `<path d="M24,24 C28,20.4 40,20.4 46,24 C40,27.6 29,27.8 24,24 Z" fill="#FFFFFF" stroke="#0B203B" stroke-width="0.8"/>` +
    `<path d="M43,22.8 C47,22.4 50,23.4 51.6,25 C48,25.6 45,25.4 43,25 Z" fill="#0B203B"/>` +
    `<path d="M25.5,23.4 C20,22.4 14,21.4 9.6,21" fill="none" stroke="#0B203B" stroke-width="1.9" stroke-linecap="round"/>` +
    `<circle cx="8.6" cy="20.9" r="1.7" fill="#0B203B"/><circle cx="8.9" cy="19.6" r="0.85" fill="#D9472B"/>` +
    `<path d="M7.2,21.3 L1.5,22.6" stroke="#C68B59" stroke-width="1.1" stroke-linecap="round"/>` +
    wing(false) +
    `</g></svg>`
  );
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (t: number) => t * t * (3 - 2 * t);
const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const easeInOutSine = (t: number) => (1 - Math.cos(Math.PI * t)) / 2;
const easeOut = (t: number) => 1 - (1 - t) ** 2;
const easeIn = (t: number) => t ** 2;

function pointOn(s: Segment, u: number): Point {
  const [a, b, c, d] = s.p;
  const v = 1 - u;
  const k = [v * v * v, 3 * v * v * u, 3 * v * u * u, u * u * u];
  return { x: k[0] * a.x + k[1] * b.x + k[2] * c.x + k[3] * d.x, y: k[0] * a.y + k[1] * b.y + k[2] * c.y + k[3] * d.y };
}

/** Direction of travel along the curve, in degrees (0 = right, 90 = down). */
function heading(s: Segment, u: number) {
  const [a, b, c, d] = s.p;
  const v = 1 - u;
  const dx = 3 * v * v * (b.x - a.x) + 6 * v * u * (c.x - b.x) + 3 * u * u * (d.x - c.x);
  const dy = 3 * v * v * (b.y - a.y) + 6 * v * u * (c.y - b.y) + 3 * u * u * (d.y - c.y);
  return (Math.atan2(dy, dx) * 180) / Math.PI;
}

/** How far the bird tips its beak up or down while flying, at most 30 degrees. */
function tilt(deg: number, facingRight: boolean) {
  return clamp((((facingRight ? deg : deg - 180) + 540) % 360) - 180, -30, 30);
}

type CarryOptions = {
  /** Wrapper around the bundle drawing in the bar. */
  bag: HTMLElement;
  /** Wrapper of the bundle drawing in the top bar, rendered after this call (hidden until landing). */
  getTarget: () => HTMLElement | null;
  /** Called once: when the bundle is down, or when the flight is cut short. */
  onLand: () => void;
};

/** Starts the flight and returns a function that stops it and tidies up. */
export function carryBagToNav({ bag, getTarget, onLand }: CarryOptions): () => void {
  // Measure now, before the bar starts sliding away.
  const from = bag.getBoundingClientRect();
  const drawing = bag.querySelector("svg");
  let landed = false;
  const land = () => {
    if (landed) return;
    landed = true;
    onLand();
  };
  if (!drawing || !from.width) {
    land();
    return () => {};
  }

  const layer = document.createElement("div");
  layer.setAttribute("aria-hidden", "true");
  Object.assign(layer.style, {
    position: "fixed",
    inset: "0",
    zIndex: "66",
    pointerEvents: "none",
    overflow: "hidden",
  } satisfies Partial<CSSStyleDeclaration>);

  // A copy of the bundle on top of the real one: it stays put while the bar slides away.
  const s0 = from.width;
  const parcel = document.createElement("div");
  const copy = drawing.cloneNode(true) as SVGSVGElement;
  copy.removeAttribute("class");
  copy.setAttribute("width", "100%");
  copy.setAttribute("height", "100%");
  parcel.appendChild(copy);
  Object.assign(parcel.style, {
    position: "absolute",
    left: "0",
    top: "0",
    width: `${s0}px`,
    height: `${s0}px`,
    transformOrigin: `${s0 / 2}px ${GRIP * s0}px`,
    transform: `translate(${from.left}px, ${from.top}px)`,
    filter: "drop-shadow(0 7px 5px rgba(11,32,59,.22))",
  } satisfies Partial<CSSStyleDeclaration>);
  layer.appendChild(parcel);
  document.body.appendChild(layer);

  const running: Animation[] = [];
  let frame = 0;
  const stop = () => {
    cancelAnimationFrame(frame);
    for (const a of running) a.cancel();
    layer.remove();
    land();
  };

  const fly = (target: HTMLElement, to: DOMRect) => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const s1 = to.width;
    const home = { x: from.left + s0 / 2, y: from.top + s0 / 2 };
    const spot = { x: to.left + s1 / 2, y: to.top + s1 / 2 };
    const dir = spot.x >= home.x ? 1 : -1;
    const right = dir === 1;

    // The bundle hops up off the bar; the crane catches it at the top of the hop.
    const caught = {
      x: clamp(home.x + dir * Math.min(90, Math.abs(spot.x - home.x) * 0.35), 90, vw - 90),
      y: home.y - Math.min(150, vh * 0.2),
    };
    const knot = (c: Point, size: number) => ({ x: c.x, y: c.y - size / 2 + GRIP * size });
    const k0 = knot(home, s0);
    const kc = knot(caught, s0);
    const kt = knot(spot, s1);

    const craneW = clamp(vw * 0.32, 112, 150);
    const unit = craneW / VIEW.w;
    const craneH = VIEW.h * unit;
    const beak = { x: ((right ? MIRROR - BEAK.x : BEAK.x) - VIEW.x) * unit, y: (BEAK.y - VIEW.y) * unit };

    // Dive in from above, climb to the top bar with the bundle, then fly off.
    const start = { x: kc.x - dir * 260, y: -craneH };
    const exit = { x: kt.x + dir * 260, y: kt.y - 200 };
    const dive: Segment = {
      p: [start, { x: start.x + dir * 30, y: lerp(start.y, kc.y, 0.6) }, { x: kc.x - dir * 150, y: kc.y }, kc],
      ms: 560,
      ease: easeInOutSine,
    };
    const climb: Segment = {
      p: [kc, { x: kc.x + dir * 90, y: kc.y + 25 }, { x: kt.x - dir * 30, y: kt.y + 170 }, kt],
      ms: 900,
      ease: easeInOut,
    };
    const away: Segment = {
      p: [kt, { x: kt.x + dir * 80, y: kt.y - 10 }, { x: exit.x - dir * 60, y: exit.y + 50 }, exit],
      ms: 480,
      ease: easeIn,
    };
    const carried = dive.ms + climb.ms;
    const total = carried + away.ms;

    // The beak follows the path; the body tips with the direction of travel.
    const N = 24;
    const path: { t: number; p: Point; tilt: number }[] = [];
    let t0 = 0;
    [dive, climb, away].forEach((seg, i) => {
      for (let k = i ? 1 : 0; k <= N; k++) {
        const u = seg.ease(k / N);
        path.push({ t: t0 + (k / N) * seg.ms, p: pointOn(seg, u), tilt: tilt(heading(seg, u), right) });
      }
      t0 += seg.ms;
    });
    const fadeFrom = total - away.ms * 0.4;
    const craneFrames: Keyframe[] = path.map((s, i) => {
      const near = path.slice(Math.max(0, i - 2), i + 3);
      const angle = near.reduce((sum, n) => sum + n.tilt, 0) / near.length;
      return {
        offset: s.t / total,
        transform: `translate(${s.p.x - beak.x}px, ${s.p.y - beak.y}px) rotate(${angle}deg)`,
        opacity: s.t <= fadeFrom ? 1 : clamp((total - s.t) / (total - fadeFrom), 0, 1),
      };
    });

    const crane = document.createElement("div");
    crane.innerHTML = craneMarkup(right);
    Object.assign(crane.style, {
      position: "absolute",
      left: "0",
      top: "0",
      width: `${craneW}px`,
      height: `${craneH}px`,
      transformOrigin: `${beak.x}px ${beak.y}px`,
      transform: String(craneFrames[0].transform),
    } satisfies Partial<CSSStyleDeclaration>);
    layer.insertBefore(crane, parcel); // the bundle in front, so the beak tip tucks into the knot

    // Wings folded for the dive, then strong beats to lift the bundle.
    const beat = 250;
    crane.querySelectorAll<SVGGElement>("[data-wing]").forEach((wing, i) => {
      const glide = "scaleY(0.3) rotate(0deg)";
      const frames: Keyframe[] = [
        { offset: 0, transform: glide },
        { offset: (dive.ms * 0.75) / total, transform: glide, easing: "ease-in-out" },
      ];
      let t = dive.ms * 0.75 + i * 40;
      let down = false;
      while (t + beat / 2 < total) {
        t += beat / 2;
        frames.push({
          offset: t / total,
          transform: down ? "scaleY(-0.75) rotate(6deg)" : "scaleY(1) rotate(-6deg)",
          easing: "ease-in-out",
        });
        down = !down;
      }
      frames.push({ offset: 1, transform: "scaleY(1) rotate(-6deg)" });
      running.push(wing.animate(frames, { duration: total, fill: "forwards" }));
    });

    const place = (k: Point, rot: number, size: number) =>
      `translate(${k.x - s0 / 2}px, ${k.y - GRIP * s0}px) rotate(${rot}deg) scale(${size / s0})`;
    const parcelFrames: Keyframe[] = [];
    // The hop, while the crane dives.
    for (let k = 0; k <= N; k++) {
      const tau = k / N;
      const p = { x: lerp(k0.x, kc.x, easeInOutSine(tau)), y: lerp(k0.y, kc.y, easeOut(tau)) };
      parcelFrames.push({ offset: (tau * dive.ms) / carried, transform: place(p, -dir * 12 * Math.sin(Math.PI * tau), s0) });
    }
    // In the beak: it swings back as the crane pulls away, then settles as it lands.
    for (let k = 1; k <= N; k++) {
      const tau = k / N;
      const ms = tau * climb.ms;
      const settle = 1 - smooth(clamp((tau - 0.75) / 0.25, 0, 1));
      const swing = dir * 16 * Math.exp(-ms / 420) * Math.sin((2 * Math.PI * ms) / 560) * settle;
      parcelFrames.push({
        offset: (dive.ms + ms) / carried,
        transform: place(pointOn(climb, climb.ease(tau)), swing, lerp(s0, s1, easeInOut(tau))),
      });
    }

    const parcelRun = parcel.animate(parcelFrames, { duration: carried, fill: "forwards" });
    const craneRun = crane.animate(craneFrames, { duration: total, fill: "forwards" });
    running.push(parcelRun, craneRun);

    parcelRun.onfinish = () => {
      land();
      if (!target.isConnected) {
        running.push(parcel.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, fill: "forwards" }));
        return;
      }
      // Swap the copy for the real bundle as soon as the page shows it, then a little bounce.
      let tries = 0;
      const swap = () => {
        if (getComputedStyle(target).opacity !== "1" && tries++ < 20) {
          frame = requestAnimationFrame(swap);
          return;
        }
        parcel.remove();
        target.animate(
          [{ transform: "scale(1.18, 0.8)" }, { transform: "scale(0.94, 1.06)", offset: 0.5 }, { transform: "scale(1)" }],
          { duration: 380, easing: "ease-out" }
        );
        target.closest("button")?.animate(
          [
            { transform: "scale(1)" },
            { transform: "scale(1.12) rotate(-6deg)", offset: 0.35 },
            { transform: "scale(0.97) rotate(2deg)", offset: 0.7 },
            { transform: "scale(1)" },
          ],
          { duration: 460, easing: "ease-out" }
        );
      };
      frame = requestAnimationFrame(swap);
    };
    craneRun.onfinish = () => {
      cancelAnimationFrame(frame);
      layer.remove();
    };
  };

  // Wait one frame so the page has drawn the empty spot in the top bar.
  frame = requestAnimationFrame(() => {
    const target = getTarget();
    const to = target?.getBoundingClientRect();
    if (!target || !to?.width) {
      const fade = parcel.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 250, fill: "forwards" });
      running.push(fade);
      fade.onfinish = stop;
      return;
    }
    fly(target, to);
  });

  return stop;
}
