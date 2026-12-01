import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { frameBackground } from "../../data/frames";
import { LAYOUTS, type LayoutOption, type Slot } from "../../data/layouts";
import { logoFor } from "../../data/logo";
import { rectIn, rectInSlot } from "../../utils/rect";
import "./FourCutFrame.scss";

export interface FrameStyle {
  id: string;
  background: string;
  /** 이미지 프레임일 때 CSS background-image */
  image?: string;
  dark?: boolean;
}

interface FourCutFrameProps {
  photos: (string | null)[];
  /** 사진 배치 레이아웃 (기본: 4x6 2x2) */
  layout?: LayoutOption;
  frame?: FrameStyle;
  filter?: string;
  /** 지정하면 모든 칸에 이 카메라 스트림을 실시간으로 보여준다 (photos 대신) */
  stream?: MediaStream | null;
  /** 지정하면 사진이 든 칸을 눌러 이 콜백을 부른다 (선택 해제 등) */
  onCellClick?: (index: number) => void;
  /** 사진도 스트림도 없는 칸에 보여줄 내용 (로딩 표시 등) */
  emptyCell?: ReactNode;
  mirrored?: boolean;
  bordered?: boolean;
  className?: string;
  style?: CSSProperties;
}

/** 카메라 스트림을 보여주는 칸. 같은 스트림을 여러 video 에 연결한다 */
function LiveCell({
  stream,
  mirrored,
  filter,
}: {
  stream: MediaStream;
  mirrored?: boolean;
  filter?: string;
}) {
  const ref = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.srcObject = stream;
    video.play().catch(() => undefined);
    return () => {
      video.srcObject = null;
    };
  }, [stream]);

  return (
    <video
      ref={ref}
      className={
        mirrored ? "four-cut__img four-cut__img--mirrored" : "four-cut__img"
      }
      style={{ filter }}
      autoPlay
      playsInline
      muted
    />
  );
}

function FourCutFrame({
  photos,
  layout = LAYOUTS[0],
  frame,
  filter,
  stream,
  onCellClick,
  emptyCell,
  mirrored,
  bordered = true,
  className,
  style,
}: FourCutFrameProps) {
  const { width: W, height: H } = layout;
  const rect = (s: Slot): CSSProperties => rectIn(s, W, H);
  const decor = layout.decor ?? [];

  // --ratio: 페이지에서 높이 기준으로 크기를 정할 때 폭 제한 계산에 쓴다 (mixins.fit-preview)
  const frameStyle = {
    aspectRatio: `${W} / ${H}`,
    "--ratio": W / H,
    ...(frame ? { background: frameBackground(frame) } : {}),
    ...style,
  } as CSSProperties;

  return (
    <div
      className={[
        "four-cut",
        bordered ? "four-cut--bordered" : "",
        frame?.dark ? "four-cut--dark" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={frameStyle}
    >
      {layout.slots.map((slot, i) => {
        const src = photos[i] ?? null;
        const clickable = !!onCellClick && !!src && !stream;
        return (
          <div
            key={i}
            className={clickable ? "four-cut__cell four-cut__cell--clickable" : "four-cut__cell"}
            style={rect(slot)}
            onClick={clickable ? () => onCellClick(i) : undefined}
            role={clickable ? "button" : undefined}
            aria-label={clickable ? `${i + 1}번 사진 빼기` : undefined}
          >
            {stream ? (
              <LiveCell stream={stream} mirrored={mirrored} filter={filter} />
            ) : !src && emptyCell ? (
              emptyCell
            ) : (
              src && (
                <img
                  src={src}
                  alt=""
                  className={
                    mirrored
                      ? "four-cut__img four-cut__img--mirrored"
                      : "four-cut__img"
                  }
                  style={{ filter }}
                />
              )
            )}
            {decor
              .filter((d) => d.clip === i)
              .map((d, k) => (
                <img key={k} src={d.image} alt="" className="four-cut__decor" style={rectInSlot(d, slot)} />
              ))}
            {clickable && <span className="four-cut__remove">✕</span>}
          </div>
        );
      })}
      {decor
        .filter((d) => d.clip === undefined)
        .map((d, k) => (
          <img key={k} src={d.image} alt="" className="four-cut__decor four-cut__decor--free" style={rect(d)} />
        ))}
      <div className="four-cut__footer" style={rect(layout.logo)}>
        <img
          src={logoFor(frame?.dark)}
          alt="천지네컷"
          className="four-cut__logo"
          style={{ height: `${(layout.logo.size / W) * 100}cqw` }}
        />
      </div>
    </div>
  );
}

export default FourCutFrame;
