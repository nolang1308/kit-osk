import type { CSSProperties } from "react";
import type { LayoutOption } from "../../data/layouts";
import type { FaceBox } from "../../hooks/useFaceDetection";
import "./FaceBubbles.scss";

interface FaceBubblesProps {
  faces: FaceBox[];
  /** 얼굴마다 붙일 문구 (칸/얼굴 순서로 순환) */
  phrases: string[];
  /** 비디오 원본 비율 (videoWidth / videoHeight) */
  videoRatio: number;
  /** 프레임 레이아웃. 각 칸 위 얼굴 위치를 프레임 좌표로 환산한다 */
  layout: LayoutOption;
  mirrored?: boolean;
}

const MAX_FACES = 2;
const TILTS = [-5, 4, -3, 6, -2, 3];

/**
 * 프레임 전체 크기의 오버레이. 각 칸에 object-fit: cover 로 채워진 비디오 위 얼굴 위치를
 * 프레임 기준 % 로 환산해 얼굴 머리 위에 말풍선을 띄운다. 프레임 밖으로 삐져나올 수 있다.
 */
function FaceBubbles({ faces, phrases, videoRatio, layout, mirrored }: FaceBubblesProps) {
  if (faces.length === 0 || phrases.length === 0) return null;

  const { width: W, height: H } = layout;
  const shown = faces.slice(0, MAX_FACES);

  return (
    <div className="face-bubbles">
      {layout.slots.map((slot, si) => {
        // 칸 안에서 cover 로 그려진 비디오의 위치/크기 (칸 좌표, 단위 = 레이아웃 단위)
        const scale = Math.max(slot.w / videoRatio, slot.h);
        const dw = videoRatio * scale;
        const dh = scale;
        const ox = (slot.w - dw) / 2;
        const oy = (slot.h - dh) / 2;

        return shown.map((f, fi) => {
          const nx = mirrored ? 1 - (f.x + f.w) : f.x;
          const cx = slot.x + ox + (nx + f.w / 2) * dw;
          const top = slot.y + oy + f.y * dh;
          const n = si * MAX_FACES + fi;
          const phrase = phrases[n % phrases.length];
          const style: CSSProperties = {
            left: `${(cx / W) * 100}%`,
            top: `${(top / H) * 100}%`,
            transform: `translate(-50%, -100%) rotate(${TILTS[n % TILTS.length]}deg)`,
            animationDelay: `${(n % 4) * 60}ms`,
          };
          return (
            <div key={`${si}-${fi}-${phrase}`} className="face-bubble" style={style}>
              {phrase}
            </div>
          );
        });
      })}
    </div>
  );
}

export default FaceBubbles;
