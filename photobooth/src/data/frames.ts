import type { FrameStyle } from "../components/FourCutFrame/FourCutFrame";
// import cloud from "../assets/frames/cloud.jpg";
// import flower from "../assets/frames/flower.jpg";
// import night from "../assets/frames/night.jpg";
import sunset_1 from "../assets/frames/sunset_1.jpg";
import sunset_2 from "../assets/frames/sunset_2.jpg";
import sunset_3 from "../assets/frames/sunset_3.jpg";
import sunglitter_1 from "../assets/frames/sunglitter_1.jpg";
import sunglitter_2 from "../assets/frames/sunglitter_2.jpg";
import sunglitter_3 from "../assets/frames/sunglitter_3.jpg";
import sky_1 from "../assets/frames/sky_1.jpg";
import sky_2 from "../assets/frames/sky_2.jpg";
import sky_3 from "../assets/frames/sky_3.jpg";

export type FrameCategory = "solid" | "gradient" | "pattern" | "photo";

export interface FrameOption extends FrameStyle {
  name: string;
  category: FrameCategory;
}

export const FRAME_CATEGORIES: { id: FrameCategory | "all"; label: string }[] = [
  { id: "all", label: "전체" },
  { id: "solid", label: "단색" },
  { id: "gradient", label: "그라데이션" },
  { id: "pattern", label: "패턴" },
  { id: "photo", label: "사진" },
];

// 4x6 비율(1200x1800)의 SVG를 data URL로 만들어 CSS 배경과 canvas 합성에서 동일하게 쓴다
const W = 1200;
const H = 1800;

function svgUrl(inner: string, defs = "") {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${defs ? `<defs>${defs}</defs>` : ""}${inner}</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function gradient(stops: string[], angle = 160) {
  const rad = (angle * Math.PI) / 180;
  const x2 = 50 + Math.sin(rad) * 50;
  const y2 = 50 - Math.cos(rad) * 50;
  const x1 = 100 - x2;
  const y1 = 100 - y2;
  const stopEls = stops
    .map((c, i) => `<stop offset="${(i / (stops.length - 1)) * 100}%" stop-color="${c}"/>`)
    .join("");
  return svgUrl(
    `<rect width="${W}" height="${H}" fill="url(#g)"/>`,
    `<linearGradient id="g" x1="${x1}%" y1="${y1}%" x2="${x2}%" y2="${y2}%">${stopEls}</linearGradient>`,
  );
}

function pattern(bg: string, tile: number, content: string) {
  return svgUrl(
    `<rect width="${W}" height="${H}" fill="${bg}"/><rect width="${W}" height="${H}" fill="url(#p)"/>`,
    `<pattern id="p" width="${tile}" height="${tile}" patternUnits="userSpaceOnUse">${content}</pattern>`,
  );
}

const HEART =
  "M32 54 C20 44 8 36 8 24 C8 16 14 10 21 10 C26 10 30 13 32 17 C34 13 38 10 43 10 C50 10 56 16 56 24 C56 36 44 44 32 54 Z";

export const FRAMES: FrameOption[] = [
  // ── 단색 ──
  { id: "white", name: "화이트", category: "solid", background: "#ffffff" },
  { id: "black", name: "블랙", category: "solid", background: "#111111", dark: true },
  { id: "cream", name: "크림", category: "solid", background: "#fff4dc" },
  { id: "pink", name: "핑크", category: "solid", background: "#ffd6e0" },
  { id: "mint", name: "민트", category: "solid", background: "#d3f3e8" },
  { id: "lavender", name: "라벤더", category: "solid", background: "#e3d9ff" },
  { id: "sky", name: "스카이", category: "solid", background: "#d6ebff" },
  { id: "lemon", name: "레몬", category: "solid", background: "#fff3b0" },
  { id: "navy", name: "네이비", category: "solid", background: "#1f2a44", dark: true },
  { id: "wine", name: "와인", category: "solid", background: "#6b1d2e", dark: true },

  // ── 그라데이션 ──
  { id: "g-sunset", name: "선셋", category: "gradient", background: "#ff8a9b", image: gradient(["#ff9a8b", "#ff6a88", "#ff99ac"]) },
  { id: "g-aurora", name: "오로라", category: "gradient", background: "#c8e6e7", image: gradient(["#a8edea", "#fed6e3"]) },
  { id: "g-peach", name: "피치", category: "gradient", background: "#fdd6b9", image: gradient(["#ffecd2", "#fcb69f"]) },
  { id: "g-lime", name: "라임", category: "gradient", background: "#b8f18d", image: gradient(["#d4fc79", "#96e6a1"]) },
  { id: "g-ocean", name: "오션", category: "gradient", background: "#3fb0cc", image: gradient(["#2193b0", "#6dd5ed"]), dark: true },
  { id: "g-midnight", name: "미드나잇", category: "gradient", background: "#1c2a43", image: gradient(["#141e30", "#243b55"]), dark: true },
  { id: "g-grape", name: "그레이프", category: "gradient", background: "#8e5fd6", image: gradient(["#667eea", "#764ba2"]), dark: true },

  // ── 패턴 ──
  {
    id: "p-dots",
    name: "도트",
    category: "pattern",
    background: "#ffffff",
    image: pattern("#ffffff", 48, '<circle cx="24" cy="24" r="6" fill="#dcdcdc"/>'),
  },
  {
    id: "p-stripe",
    name: "스트라이프",
    category: "pattern",
    background: "#fff5f7",
    image: pattern("#fff5f7", 56, '<rect width="28" height="56" fill="#ffd1dc"/>'),
  },
  {
    id: "p-gingham",
    name: "체크",
    category: "pattern",
    background: "#ffffff",
    image: pattern(
      "#ffffff",
      64,
      '<rect width="32" height="64" fill="#cfe3ff" opacity="0.6"/><rect width="64" height="32" fill="#cfe3ff" opacity="0.6"/>',
    ),
  },
  {
    id: "p-heart",
    name: "하트",
    category: "pattern",
    background: "#ffe9ee",
    image: pattern("#ffe9ee", 64, `<path d="${HEART}" fill="#ffb3c4"/>`),
  },
  {
    id: "p-star",
    name: "스타",
    category: "pattern",
    background: "#1b2440",
    image: pattern(
      "#1b2440",
      96,
      '<circle cx="16" cy="20" r="3" fill="#ffffff" opacity="0.9"/><circle cx="60" cy="52" r="2" fill="#ffffff" opacity="0.7"/><circle cx="84" cy="14" r="1.5" fill="#ffffff" opacity="0.6"/><circle cx="36" cy="76" r="2.5" fill="#fff4b0" opacity="0.9"/>',
    ),
    dark: true,
  },
  {
    id: "p-grid",
    name: "모눈",
    category: "pattern",
    background: "#f7f7f7",
    image: pattern("#f7f7f7", 40, '<path d="M0 0H40V40" fill="none" stroke="#d8d8d8" stroke-width="2"/>'),
  },

  // ── 사진 ──
  { id: "sunset_1", name: "노을 1", category: "photo", background: "#c9825e", image: sunset_1, dark: true },
  { id: "sunset_2", name: "노을 2", category: "photo", background: "#c9825e", image: sunset_2, dark: true },
  { id: "sunset_3", name: "노을 3", category: "photo", background: "#c9825e", image: sunset_3, dark: true },
  { id: "sunglitter_1", name: "윤슬_1", category: "photo", background: "#c9825e", image: sunglitter_1, dark: true },
  { id: "sunglitter_2", name: "윤슬_2", category: "photo", background: "#c9825e", image: sunglitter_2, dark: true },
  { id: "sunglitter_3", name: "윤슬_3", category: "photo", background: "#c9825e", image: sunglitter_3, dark: true },
  { id: "sky_1", name: "하늘_1", category: "photo", background: "#c9825e", image: sky_1, dark: true },
  { id: "sky_2", name: "하늘_2", category: "photo", background: "#c9825e", image: sky_2, dark: true },
  { id: "sky_3", name: "하늘_3", category: "photo", background: "#c9825e", image: sky_3, dark: true },
  // { id: "night", name: "밤하늘", category: "photo", background: "#1f2a3d", image: night, dark: true },
  // { id: "cloud", name: "구름", category: "photo", background: "#7ea9d6", image: cloud },
  // { id: "flower", name: "꽃밭", category: "photo", background: "#6f8a3c", image: flower, dark: true },
];

export const DEFAULT_FRAME_ID = FRAMES[0].id;

/** CSS background 값. data URL 안의 괄호가 url()을 깨지 않도록 따옴표로 감싼다 */
export function frameBackground(frame: FrameStyle): string {
  return frame.image ? `url("${frame.image}") center / cover` : frame.background;
}

export function findFrame(id: string): FrameOption {
  return FRAMES.find((f) => f.id === id) ?? FRAMES[0];
}
