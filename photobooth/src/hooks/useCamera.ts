import { useCallback, useEffect, useRef, useState } from "react";

export type Facing = "user" | "environment";

interface UseCameraResult {
  videoRef: React.RefObject<HTMLVideoElement | null>;
  /** 활성 스트림. 여러 <video> 에 동시에 연결할 수 있다 */
  stream: MediaStream | null;
  ready: boolean;
  error: string | null;
  facing: Facing;
  flip: () => void;
  /** 현재 프리뷰를 주어진 가로/세로 비율로 가운데 크롭해 JPEG dataURL 반환 (기본 3:4) */
  capture: (ratio?: number) => string | null;
}

/** getUserMedia 기반 카메라 프리뷰 + 캡처 */
export function useCamera(initialFacing: Facing = "user"): UseCameraResult {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [facing, setFacing] = useState<Facing>(initialFacing);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const stop = useCallback(() => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setStream(null);
  }, []);

  useEffect(() => {
    let cancelled = false;
    setReady(false);
    setError(null);

    async function start() {
      stop();
      if (!navigator.mediaDevices?.getUserMedia) {
        setError("이 기기에서는 카메라를 사용할 수 없어요.");
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: facing, width: { ideal: 1920 }, height: { ideal: 1440 } },
          audio: false,
        });
        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        streamRef.current = stream;
        setStream(stream);
        const video = videoRef.current;
        if (video) {
          video.srcObject = stream;
          await video.play().catch(() => undefined);
        }
        setReady(true);
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : "카메라를 열 수 없어요.");
      }
    }

    void start();
    return () => {
      cancelled = true;
      stop();
    };
  }, [facing, stop]);

  const flip = useCallback(() => {
    setFacing((f) => (f === "user" ? "environment" : "user"));
  }, []);

  const capture = useCallback((ratio = 3 / 4): string | null => {
    const video = videoRef.current;
    if (!video || video.videoWidth === 0) return null;

    const vw = video.videoWidth;
    const vh = video.videoHeight;
    const targetRatio = ratio;
    let sw = vw;
    let sh = vh;
    if (vw / vh > targetRatio) {
      sw = Math.round(vh * targetRatio);
    } else {
      sh = Math.round(vw / targetRatio);
    }
    const sx = Math.round((vw - sw) / 2);
    const sy = Math.round((vh - sh) / 2);

    // 긴 변을 1200px 로
    const canvas = document.createElement("canvas");
    if (targetRatio >= 1) {
      canvas.width = 1200;
      canvas.height = Math.round(1200 / targetRatio);
    } else {
      canvas.height = 1200;
      canvas.width = Math.round(1200 * targetRatio);
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    if (facing === "user") {
      ctx.translate(canvas.width, 0);
      ctx.scale(-1, 1);
    }
    ctx.drawImage(video, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/jpeg", 0.92);
  }, [facing]);

  return { videoRef, stream, ready, error, facing, flip, capture };
}
