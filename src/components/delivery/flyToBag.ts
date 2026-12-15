// When a dish is added, a small round copy of its photo jumps from the button
// into the bag at the bottom of the screen, and the bag gives a little shake.
// One-off animations only (no loops), and nothing at all for reduced-motion users.

// Centre of the bag icon once the bag bar has stopped moving. The bar slides up when
// the first dish goes in; offsetTop ignores that slide, so we aim at its final place.
function restingCenter(target: HTMLElement) {
  const box = target.getBoundingClientRect();
  const bar = target.closest("aside");
  if (!bar) return { x: box.left + box.width / 2, y: box.top + box.height / 2 };
  const barBox = bar.getBoundingClientRect();
  return {
    x: bar.offsetLeft + (box.left - barBox.left) + box.width / 2,
    y: bar.offsetTop + (box.top - barBox.top) + box.height / 2,
  };
}

export function flyToBag(from: HTMLElement, image?: string) {
  if (typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const start = from.getBoundingClientRect();

  requestAnimationFrame(() => {
    const target = document.querySelector<HTMLElement>("[data-bag-target]");
    if (!target) return;
    if (!target.getBoundingClientRect().width) return;
    const { x: endX, y: endY } = restingCenter(target);
    const size = 46;
    const x0 = start.left + start.width / 2;
    const y0 = start.top + start.height / 2;

    const token = document.createElement(image ? "img" : "span");
    if (image) {
      (token as HTMLImageElement).src = image;
      (token as HTMLImageElement).alt = "";
    }
    token.setAttribute("aria-hidden", "true");
    Object.assign(token.style, {
      position: "fixed",
      left: `${x0 - size / 2}px`,
      top: `${y0 - size / 2}px`,
      width: `${size}px`,
      height: `${size}px`,
      borderRadius: "9999px",
      objectFit: "cover",
      background: "#C8371D",
      border: "3px solid #fff",
      boxShadow: "0 0 0 1.5px #0B203B, 0 10px 20px rgba(11,32,59,.3)",
      zIndex: "65",
      pointerEvents: "none",
    } satisfies Partial<CSSStyleDeclaration>);
    document.body.appendChild(token);

    const dx = endX - x0;
    const dy = endY - y0;
    const lift = Math.min(140, 70 + Math.abs(dx) * 0.25);
    const flight = token.animate(
      [
        { transform: "translate(0, 0) scale(1)", opacity: 1 },
        { transform: `translate(${dx * 0.4}px, ${dy * 0.4 - lift}px) scale(0.95)`, opacity: 1, offset: 0.45 },
        { transform: `translate(${dx}px, ${dy}px) scale(0.32)`, opacity: 0.7 },
      ],
      { duration: 720, easing: "cubic-bezier(.5,0,.5,1)" }
    );
    const done = () => token.remove();
    flight.oncancel = done;
    flight.onfinish = () => {
      done();
      target.animate(
        [
          { transform: "scale(1) rotate(0)" },
          { transform: "scale(1.16) rotate(-7deg)", offset: 0.35 },
          { transform: "scale(0.97) rotate(3deg)", offset: 0.7 },
          { transform: "scale(1) rotate(0)" },
        ],
        { duration: 460, easing: "ease-out" }
      );
    };
  });
}
