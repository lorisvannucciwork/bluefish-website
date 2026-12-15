// Japanese characters drawn as strokes in a 100 x 100 box, so they look the same on
// every device (the site's fonts have no Japanese letters, and computers without a
// Japanese font would show empty boxes or a stroke-order practice font).
//   青魚 (ao-zakana) = "blue fish", a real Japanese word for fish like mackerel
//   寿司 (sushi)

export const KANJI = {
  // 青 blue: 龶 on top of 月
  ao: [
    "M24,11 H76",
    "M50,3 V35",
    "M29,23 H71",
    "M9,35 H91",
    "M27,46 V82 Q27,92 18,98",
    "M27,46 H73 V89 Q73,96 64,94",
    "M27,60 H73",
    "M27,74 H73",
  ].join(" "),
  // 魚 fish: ⺈, 田, 灬
  sakana: [
    "M42,3 L24,21",
    "M37,12 H64 L54,25",
    "M22,29 V64",
    "M22,29 H78 V64",
    "M50,29 V64",
    "M22,46 H78",
    "M22,64 H78",
    "M22,77 L14,93",
    "M40,79 L38,93",
    "M58,79 L62,93",
    "M77,77 L88,93",
  ].join(" "),
  // 寿 long life (the "su" of sushi)
  su: [
    "M24,10 H76",
    "M28,22 H72",
    "M8,35 H92",
    "M53,2 V35 Q50,70 14,94",
    "M28,53 H90",
    "M71,42 V87 Q71,95 61,92",
    "M44,63 L53,76",
  ].join(" "),
  // 司 the "shi" of sushi
  shi: [
    "M17,10 H82 V86 Q82,95 71,91",
    "M27,28 H67",
    "M27,44 V75",
    "M27,44 H64 V75",
    "M27,75 H64",
  ].join(" "),
};

function glyph(d: string, x: number, y: number, size: number) {
  return `<path transform="translate(${x} ${y}) scale(${size / 100})" d="${d}"/>`;
}

/** Background for the order bar: columns of 青魚 and 寿司 in faint navy, written top to
 *  bottom as in Japanese. One row, repeated sideways, so no letter is ever cut in half. */
export const KANJI_ROW = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="60" height="48" viewBox="0 0 60 48">` +
    `<g fill="none" stroke="#1A3D66" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">` +
    glyph(KANJI.ao, 6.5, 4.5, 17) +
    glyph(KANJI.sakana, 6.5, 26.5, 17) +
    glyph(KANJI.su, 36.5, 4.5, 17) +
    glyph(KANJI.shi, 36.5, 26.5, 17) +
    `</g></svg>`
)}")`;
