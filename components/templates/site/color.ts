/** Color: keeps any accent the owner picks readable. */

type Rgb = [number, number, number];

function toRgb(hex: string): Rgb {
  let h = hex.replace("#", "");
  if (h.length === 3) h = [...h].map((c) => c + c).join("");
  const n = parseInt(h.slice(0, 6), 16);
  return Number.isNaN(n) || h.length < 6 ? [120, 120, 120] : [n >> 16, (n >> 8) & 255, n & 255];
}

function luminance(rgb: Rgb): number {
  const [r, g, b] = rgb.map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: Rgb, b: Rgb): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

function shiftUntil(color: Rgb, against: Rgb, toward: Rgb, min: number): string {
  let out = color;
  for (let t = 0; t <= 1 && contrast(out, against) < min; t += 0.04) {
    out = color.map((c, i) => Math.round(c + (toward[i] - c) * t)) as Rgb;
  }
  return `rgb(${out.join(", ")})`;
}

/** The accent, lightened or darkened only as far as needed to read as text on `bg`. */
export function readable(accent: string, bg: string, min = 5.4): string {
  const against = toRgb(bg);
  const toward: Rgb = luminance(against) > 0.3 ? [0, 0, 0] : [255, 255, 255];
  return shiftUntil(toRgb(accent), against, toward, min);
}

/** Accent fill with a label color that is always legible on it. */
export function solid(accent: string, label: "light" | "dark" = "light") {
  const fill = toRgb(accent);
  const white: Rgb = [255, 255, 255];
  const ink: Rgb = [12, 12, 14];
  if (label === "dark" && contrast(fill, ink) >= 4.5) {
    return { backgroundColor: accent, color: "#0C0C0E" };
  }
  if (contrast(fill, white) < 3) return { backgroundColor: accent, color: "#0C0C0E" };
  return { backgroundColor: shiftUntil(fill, white, [0, 0, 0], 4.6), color: "#FFFFFF" };
}

export function isDark(color: string): boolean {
  return luminance(toRgb(color)) < 0.3;
}
