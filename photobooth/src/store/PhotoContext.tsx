import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { DEFAULT_FILTER_ID } from "../data/filters";
import { DEFAULT_FRAME_ID } from "../data/frames";
import {
  DEFAULT_LAYOUT_ID,
  findLayout,
  shotCountFor,
  shotGroupIndexes,
  shotGroupsFor,
  targetSlotForShot,
  type LayoutOption,
  type ShotGroup,
} from "../data/layouts";

interface PhotoState {
  /** 촬영된 원본 사진 (dataURL) */
  shots: string[];
  /** 칸별로 선택된 촬영본 인덱스. 비어 있는 칸은 null (길이 = selectCount) */
  selected: (number | null)[];
  /** 채워진 칸 수 */
  selectedCount: number;
  /** 선택한 배치 레이아웃 */
  layoutId: string;
  layout: LayoutOption;
  setLayoutId: (id: string) => void;
  /** 레이아웃 기준 촬영 장수 / 선택 장수 */
  totalShots: number;
  selectCount: number;
  /** 비율별 촬영 묶음과, 촬영 순서별 묶음 인덱스 */
  shotGroups: ShotGroup[];
  shotGroupOf: number[];
  /** 선택한 배경 프레임 id */
  frameId: string;
  setFrameId: (id: string) => void;
  /** 선택한 필터 id */
  filterId: string;
  setFilterId: (id: string) => void;
  addShot: (dataUrl: string) => void;
  resetShots: () => void;
  /** 촬영본을 첫 빈 칸에 넣거나, 이미 들어 있으면 그 칸을 비운다 */
  toggleSelect: (index: number) => void;
  /** 칸 순서대로의 사진 (빈 칸은 null) */
  selectedPhotos: (string | null)[];
}

const PhotoContext = createContext<PhotoState | null>(null);

export function PhotoProvider({ children }: { children: ReactNode }) {
  const [shots, setShots] = useState<string[]>([]);
  const [layoutId, setLayoutIdState] = useState(DEFAULT_LAYOUT_ID);
  const [frameId, setFrameId] = useState(DEFAULT_FRAME_ID);
  const [filterId, setFilterId] = useState(DEFAULT_FILTER_ID);

  const layout = useMemo(() => findLayout(layoutId), [layoutId]);
  const totalShots = shotCountFor(layout);
  const selectCount = layout.slots.length;
  const shotGroups = useMemo(() => shotGroupsFor(layout), [layout]);
  const shotGroupOf = useMemo(() => shotGroupIndexes(layout), [layout]);

  const emptySlots = (n: number): (number | null)[] => Array.from({ length: n }, () => null);
  const [selected, setSelected] = useState<(number | null)[]>(() => emptySlots(layout.slots.length));

  // 레이아웃이 바뀌면 칸 수가 달라지므로 선택을 비운다
  const setLayoutId = useCallback((id: string) => {
    setLayoutIdState(id);
    setSelected(emptySlots(findLayout(id).slots.length));
  }, []);

  const addShot = useCallback(
    (dataUrl: string) => {
      setShots((prev) => (prev.length >= totalShots ? prev : [...prev, dataUrl]));
    },
    [totalShots],
  );

  const resetShots = useCallback(() => {
    setShots([]);
    setLayoutIdState(DEFAULT_LAYOUT_ID);
    setSelected(emptySlots(findLayout(DEFAULT_LAYOUT_ID).slots.length));
    setFrameId(DEFAULT_FRAME_ID);
    setFilterId(DEFAULT_FILTER_ID);
  }, []);

  const toggleSelect = useCallback(
    (index: number) => {
      setSelected((prev) => {
        const at = prev.indexOf(index);
        if (at >= 0) {
          // 이미 들어 있으면 그 칸만 비운다 (뒤 사진은 그대로)
          const next = [...prev];
          next[at] = null;
          return next;
        }
        // 장식(테크모) 프레임: 촬영 때 보여준 칸으로만 들어간다
        if (layout.decor?.length) {
          const target = targetSlotForShot(layout, index);
          if (prev[target] !== null) return prev;
          const next = [...prev];
          next[target] = index;
          return next;
        }
        // 그 외: 같은 비율 묶음의 빈 칸 중 가장 앞 칸에 넣는다
        const group = shotGroups[shotGroupOf[index] ?? 0];
        const empty = group?.slotIndexes.find((si) => prev[si] === null);
        if (empty === undefined) return prev;
        const next = [...prev];
        next[empty] = index;
        return next;
      });
    },
    [layout, shotGroups, shotGroupOf],
  );

  const selectedPhotos = useMemo(
    () => selected.map((i) => (i === null ? null : (shots[i] ?? null))),
    [selected, shots],
  );
  const selectedCount = useMemo(() => selected.filter((i) => i !== null).length, [selected]);

  const value = useMemo(
    () => ({
      shots,
      selected,
      selectedCount,
      layoutId,
      layout,
      setLayoutId,
      totalShots,
      selectCount,
      shotGroups,
      shotGroupOf,
      frameId,
      setFrameId,
      filterId,
      setFilterId,
      addShot,
      resetShots,
      toggleSelect,
      selectedPhotos,
    }),
    [
      shots,
      selected,
      selectedCount,
      layoutId,
      layout,
      setLayoutId,
      totalShots,
      selectCount,
      shotGroups,
      shotGroupOf,
      frameId,
      filterId,
      addShot,
      resetShots,
      toggleSelect,
      selectedPhotos,
    ],
  );

  return <PhotoContext.Provider value={value}>{children}</PhotoContext.Provider>;
}

export function usePhotos() {
  const ctx = useContext(PhotoContext);
  if (!ctx) throw new Error("usePhotos must be used within PhotoProvider");
  return ctx;
}
