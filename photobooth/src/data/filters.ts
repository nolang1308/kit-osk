export interface FilterOption {
  id: string;
  label: string;
  /** CSS filter 값. 화면(img filter)과 canvas(ctx.filter)에서 같이 쓴다 */
  css: string;
}

export const FILTERS: FilterOption[] = [
  { id: "none", label: "원본", css: "" },
  { id: "warm", label: "따뜻하게", css: "sepia(0.25) saturate(1.15) brightness(1.03)" },
  { id: "cool", label: "시원하게", css: "saturate(0.9) hue-rotate(-8deg) brightness(1.05)" },
  { id: "bw", label: "흑백", css: "grayscale(1) contrast(1.08)" },
  { id: "vintage", label: "빈티지", css: "sepia(0.5) contrast(0.95) brightness(0.98)" },
  { id: "bright", label: "화사하게", css: "brightness(1.12) saturate(1.1)" },
];

export const DEFAULT_FILTER_ID = FILTERS[0].id;

export function findFilter(id: string): FilterOption {
  return FILTERS.find((f) => f.id === id) ?? FILTERS[0];
}
