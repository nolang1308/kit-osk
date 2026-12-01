// 테크모 프레임 (일단 보류). 다시 켜려면 아래 import 와 LAYOUTS 의 tekmo-2x2 블록 주석을 풀고,
// LAYOUT_CATEGORIES 에 { id: "tekmo", label: "테크모와 함께" } 를 다시 넣는다
// import techmo1 from "../assets/techmo1.png";
// import techmo2 from "../assets/techmo2.png";
// import techmo3 from "../assets/techmo3.png";
// import techmo4 from "../assets/techmo4.png";

/**
 * 사진 배치 레이아웃.
 * 좌표 단위: 프레임 너비를 4x6은 1000, 5x15cm 스트립은 500으로 잡은 상대 단위.
 * 화면(CSS %)과 합성 canvas(px)가 같은 데이터를 쓴다.
 */
export interface Slot {
  x: number;
  y: number;
  w: number;
  h: number;
}

export type Paper = "4x6" | "strip";

export type LayoutCategory = "basic" | "tekmo";

export const LAYOUT_CATEGORIES: { id: LayoutCategory; label: string }[] = [
  { id: "basic", label: "기본 프레임" },
];

/** 프레임 위에 얹는 장식 이미지 (캐릭터 등) */
export interface Decor extends Slot {
  image: string;
  /** 지정하면 해당 슬롯 안에서만 보인다 (칸 밖은 잘림). 없으면 프레임 전체 위에 그린다 */
  clip?: number;
}

export interface LayoutOption {
  id: string;
  name: string;
  category: LayoutCategory;
  paper: Paper;
  /** 상대 단위 프레임 크기 */
  width: number;
  height: number;
  slots: Slot[];
  /** 로고 영역과 로고 이미지 높이(상대 단위). 로고는 영역 중앙에 놓인다 */
  logo: Slot & { size: number };
  decor?: Decor[];
}

export const PAPER_LABEL: Record<Paper, string> = {
  "4x6": "4×6 (10×15cm)",
  strip: "5×15cm 스트립",
};

// ── 4x6 (1000 x 1500) ──
// 로고는 세로 세컷과 같은 높이(84)로 통일하고, 사진은 로고 영역(1350) 직전까지 채운다
const P = { side: 58, top: 73, gap: 24 } as const;
const CELL_W = (1000 - P.side * 2 - P.gap) / 2; // 430
const PHOTO_BOTTOM = 1350;
const LOGO_4X6 = { x: 0, y: PHOTO_BOTTOM, w: 1000, h: 1500 - PHOTO_BOTTOM, size: 84 } as const;
const LOGO_STRIP_SIZE = 84;

const ROW2_H = Math.floor((PHOTO_BOTTOM - P.top - P.gap) / 2); // 626
const ROW3_H = Math.floor((PHOTO_BOTTOM - P.top - P.gap * 2) / 3); // 409

export const LAYOUTS: LayoutOption[] = [
  {
    id: "grid-2x2",
    name: "기본 네컷",
    category: "basic",
    paper: "4x6",
    width: 1000,
    height: 1500,
    slots: [
      { x: P.side, y: P.top, w: CELL_W, h: ROW2_H },
      { x: P.side + CELL_W + P.gap, y: P.top, w: CELL_W, h: ROW2_H },
      { x: P.side, y: P.top + ROW2_H + P.gap, w: CELL_W, h: ROW2_H },
      { x: P.side + CELL_W + P.gap, y: P.top + ROW2_H + P.gap, w: CELL_W, h: ROW2_H },
    ],
    logo: { ...LOGO_4X6 },
  },
  {
    id: "hero-3",
    name: "한 컷 크게",
    category: "basic",
    paper: "4x6",
    width: 1000,
    height: 1500,
    slots: [
      { x: 58, y: 73, w: 884, h: 800 },
      { x: 58, y: 897, w: 278, h: PHOTO_BOTTOM - 897 },
      { x: 361, y: 897, w: 278, h: PHOTO_BOTTOM - 897 },
      { x: 664, y: 897, w: 278, h: PHOTO_BOTTOM - 897 },
    ],
    logo: { ...LOGO_4X6 },
  },
  {
    id: "side-logo",
    name: "사이드 로고",
    category: "basic",
    paper: "4x6",
    width: 1000,
    height: 1500,
    slots: [
      { x: 58, y: 73, w: 430, h: 320 },
      { x: 58, y: 413, w: 430, h: 320 },
      { x: 58, y: 753, w: 430, h: 320 },
      { x: 58, y: 1093, w: 430, h: 320 },
    ],
    logo: { x: 512, y: 73, w: 430, h: 1340, size: 300 },
  },
  {
    id: "grid-2x3",
    name: "여섯 컷",
    category: "basic",
    paper: "4x6",
    width: 1000,
    height: 1500,
    slots: [
      { x: 58, y: P.top, w: 430, h: ROW3_H },
      { x: 512, y: P.top, w: 430, h: ROW3_H },
      { x: 58, y: P.top + ROW3_H + P.gap, w: 430, h: ROW3_H },
      { x: 512, y: P.top + ROW3_H + P.gap, w: 430, h: ROW3_H },
      { x: 58, y: P.top + (ROW3_H + P.gap) * 2, w: 430, h: ROW3_H },
      { x: 512, y: P.top + (ROW3_H + P.gap) * 2, w: 430, h: ROW3_H },
    ],
    logo: { ...LOGO_4X6 },
  },
  {
    id: "single",
    name: "한 컷",
    category: "basic",
    paper: "4x6",
    width: 1000,
    height: 1500,
    slots: [{ x: 58, y: 73, w: 884, h: PHOTO_BOTTOM - 73 }],
    logo: { ...LOGO_4X6 },
  },

  // // ── 테크모와 함께: 기본 네컷 배치 + 캐릭터 장식 ──
  // {
  //   id: "tekmo-2x2",
  //   name: "테크모와 함께",
  //   category: "tekmo",
  //   paper: "4x6",
  //   width: 1000,
  //   height: 1500,
  //   slots: [
  //     { x: P.side, y: P.top, w: CELL_W, h: ROW2_H },
  //     { x: P.side + CELL_W + P.gap, y: P.top, w: CELL_W, h: ROW2_H },
  //     { x: P.side, y: P.top + ROW2_H + P.gap, w: CELL_W, h: ROW2_H },
  //     { x: P.side + CELL_W + P.gap, y: P.top + ROW2_H + P.gap, w: CELL_W, h: ROW2_H },
  //   ],
  //   logo: { ...LOGO_4X6 },
  //   // 각 칸 안에서 사람 옆에 상반신만 보이게 (칸 아래로 잘림). 좌우를 번갈아 배치
  //   decor: [
  //   // 높이 420 으로 통일 (너비는 원본 비율), 상반신 60% 만 보이도록 칸 아래에서 252 위에 시작
  //     { image: techmo1, x: 233, y: 447, w: 249, h: 420, clip: 0 },
  //     { image: techmo2, x: 518, y: 447, w: 317, h: 420, clip: 1 },
  //     { image: techmo3, x: 136, y: 1097, w: 350, h: 420, clip: 2 },
  //     { image: techmo4, x: 518, y: 1097, w: 303, h: 420, clip: 3 },
  //   ],
  // },

  // ── 5x15cm 스트립 (500 x 1500) ──
  {
    id: "strip-4",
    name: "세로 네컷",
    category: "basic",
    paper: "strip",
    width: 500,
    height: 1500,
    slots: [
      { x: 30, y: 40, w: 440, h: 320 },
      { x: 30, y: 374, w: 440, h: 320 },
      { x: 30, y: 708, w: 440, h: 320 },
      { x: 30, y: 1042, w: 440, h: 320 },
    ],
    logo: { x: 0, y: 1362, w: 500, h: 138, size: LOGO_STRIP_SIZE },
  },
  {
    id: "strip-3",
    name: "세로 세컷",
    category: "basic",
    paper: "strip",
    width: 500,
    height: 1500,
    slots: [
      { x: 30, y: 40, w: 440, h: 440 },
      { x: 30, y: 494, w: 440, h: 440 },
      { x: 30, y: 948, w: 440, h: 440 },
    ],
    logo: { x: 0, y: 1388, w: 500, h: 112, size: LOGO_STRIP_SIZE },
  },
];

export const DEFAULT_LAYOUT_ID = LAYOUTS[0].id;

export function findLayout(id: string): LayoutOption {
  return LAYOUTS.find((l) => l.id === id) ?? LAYOUTS[0];
}

/** 같은 비율의 슬롯 묶음. 촬영은 묶음 단위로 진행된다 (큰 칸 먼저) */
export interface ShotGroup {
  /** 가로/세로 비율 */
  ratio: number;
  /** 이 비율에 해당하는 슬롯 인덱스 */
  slotIndexes: number[];
  /** 이 비율로 찍을 장수 (슬롯 수 + 여분) */
  shotCount: number;
  /** 묶음이 2개 이상일 때 화면에 보여줄 이름 ("큰 칸", "작은 칸") */
  label: string;
}

/**
 * 슬롯을 비율별로 묶는다. 비율이 하나뿐이면 여분 2장, 여러 개면 묶음마다 여분 1장.
 * 예) 한 컷 크게: 큰 칸 1 → 2장, 작은 칸 3 → 4장 (총 6장)
 */
export function shotGroupsFor(layout: LayoutOption): ShotGroup[] {
  // 비율 차이가 2% 이내면 같은 묶음으로 본다 (좌표 반올림 오차 흡수)
  const found: { ratio: number; area: number; slotIndexes: number[] }[] = [];
  layout.slots.forEach((s, i) => {
    const ratio = s.w / s.h;
    const cur = found.find((g) => Math.abs(g.ratio - ratio) / g.ratio < 0.02);
    if (cur) cur.slotIndexes.push(i);
    else found.push({ ratio, area: s.w * s.h, slotIndexes: [i] });
  });
  const groups = [...found].sort((a, b) => b.area - a.area);
  const extra = groups.length === 1 ? 2 : 1;
  const labels = groups.length === 2 ? ["큰 칸", "작은 칸"] : groups.map((_, i) => `${i + 1}번째 크기`);
  return groups.map((g, i) => ({
    ratio: g.ratio,
    slotIndexes: g.slotIndexes,
    shotCount: g.slotIndexes.length + extra,
    label: groups.length === 1 ? "" : labels[i],
  }));
}

/** 촬영 순서(index)별로 어느 묶음인지 */
export function shotGroupIndexes(layout: LayoutOption): number[] {
  return shotGroupsFor(layout).flatMap((g, gi) => Array.from({ length: g.shotCount }, () => gi));
}

/**
 * k번째 컷이 기본적으로 들어갈 칸. 묶음 안에서 순서대로 돌아가며 배정된다.
 * 장식(테크모) 프레임은 촬영 때 이 칸의 장식을 보여주므로, 선택도 이 칸으로 고정한다.
 */
export function targetSlotForShot(layout: LayoutOption, shotIndex: number): number {
  const groups = shotGroupsFor(layout);
  let start = 0;
  for (const g of groups) {
    if (shotIndex < start + g.shotCount) return g.slotIndexes[(shotIndex - start) % g.slotIndexes.length];
    start += g.shotCount;
  }
  return 0;
}

/** 레이아웃별 총 촬영 장수 */
export function shotCountFor(layout: LayoutOption) {
  return shotGroupsFor(layout).reduce((n, g) => n + g.shotCount, 0);
}
