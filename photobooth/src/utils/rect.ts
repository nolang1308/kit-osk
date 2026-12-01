import type { CSSProperties } from "react";
import type { Slot } from "../data/layouts";

/** 프레임(W x H) 기준 상대 좌표를 % 스타일로 */
export function rectIn(s: Slot, W: number, H: number): CSSProperties {
  return {
    left: `${(s.x / W) * 100}%`,
    top: `${(s.y / H) * 100}%`,
    width: `${(s.w / W) * 100}%`,
    height: `${(s.h / H) * 100}%`,
  };
}

/** 슬롯 내부 기준 상대 좌표를 % 스타일로 (칸 안에 갇히는 장식용) */
export function rectInSlot(s: Slot, slot: Slot): CSSProperties {
  return {
    left: `${((s.x - slot.x) / slot.w) * 100}%`,
    top: `${((s.y - slot.y) / slot.h) * 100}%`,
    width: `${(s.w / slot.w) * 100}%`,
    height: `${(s.h / slot.h) * 100}%`,
  };
}
