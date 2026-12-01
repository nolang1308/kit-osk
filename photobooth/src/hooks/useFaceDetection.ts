import { useEffect, useRef, useState, type RefObject } from "react";
import { FaceDetector, FilesetResolver } from "@mediapipe/tasks-vision";

/** 비디오 프레임 기준 정규화(0~1) 얼굴 사각형 */
export interface FaceBox {
  x: number;
  y: number;
  w: number;
  h: number;
}

const ASSET_BASE = `${import.meta.env.BASE_URL}mediapipe`;
const DETECT_INTERVAL_MS = 80; // 약 12fps
const HOLD_MS = 700; // 얼굴이 잠깐 사라져도 이 시간 동안은 유지

let detectorPromise: Promise<FaceDetector> | null = null;

/** 감지기는 앱 전체에서 한 번만 만든다 (WASM + 모델 로딩) */
function getDetector() {
  if (!detectorPromise) {
    detectorPromise = FilesetResolver.forVisionTasks(`${ASSET_BASE}/wasm`).then((vision) =>
      FaceDetector.createFromOptions(vision, {
        baseOptions: { modelAssetPath: `${ASSET_BASE}/blaze_face_short_range.tflite`, delegate: "GPU" },
        runningMode: "VIDEO",
        minDetectionConfidence: 0.5,
      }),
    );
    detectorPromise.catch(() => {
      detectorPromise = null;
    });
  }
  return detectorPromise;
}

/** MediaPipe 얼굴 감지. enabled 인 동안 video 프레임을 주기적으로 분석해 얼굴 위치를 돌려준다 */
export function useFaceDetection(videoRef: RefObject<HTMLVideoElement | null>, enabled: boolean): FaceBox[] {
  const [faces, setFaces] = useState<FaceBox[]>([]);
  const lastSeenRef = useRef(0);

  useEffect(() => {
    if (!enabled) {
      setFaces([]);
      return;
    }

    let cancelled = false;
    let raf = 0;
    let lastRun = 0;
    let lastTs = -1;

    getDetector()
      .then((detector) => {
        if (cancelled) return;

        const tick = (now: number) => {
          if (cancelled) return;
          raf = requestAnimationFrame(tick);
          const video = videoRef.current;
          if (!video || video.readyState < 2 || video.videoWidth === 0) return;
          if (now - lastRun < DETECT_INTERVAL_MS) return;
          lastRun = now;

          // MediaPipe 는 단조 증가하는 timestamp 를 요구한다
          const ts = Math.max(Math.floor(now), lastTs + 1);
          lastTs = ts;

          const vw = video.videoWidth;
          const vh = video.videoHeight;
          const result = detector.detectForVideo(video, ts);
          const boxes: FaceBox[] = [];
          for (const d of result.detections) {
            const b = d.boundingBox;
            if (!b) continue;
            boxes.push({ x: b.originX / vw, y: b.originY / vh, w: b.width / vw, h: b.height / vh });
          }

          if (boxes.length > 0) {
            lastSeenRef.current = now;
            setFaces(boxes);
          } else if (now - lastSeenRef.current > HOLD_MS) {
            setFaces((prev) => (prev.length ? [] : prev));
          }
        };
        raf = requestAnimationFrame(tick);
      })
      .catch((e) => {
        console.warn("face detector unavailable", e);
      });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
    };
  }, [videoRef, enabled]);

  return faces;
}
