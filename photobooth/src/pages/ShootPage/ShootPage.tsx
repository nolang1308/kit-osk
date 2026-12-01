import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import BackButton from "../../components/BackButton/BackButton";
import Icon from "../../components/Icon/Icon";
import { useCamera } from "../../hooks/useCamera";
import { targetSlotForShot } from "../../data/layouts";
import { usePhotos } from "../../store/PhotoContext";
import { rectInSlot } from "../../utils/rect";
import "./ShootPage.scss";

const COUNTDOWN_SECONDS = 6;
const EXTRA_SECONDS = 3;
/** "바로 촬영"을 누르면 카운트다운을 이 값으로 당긴다 */
const QUICK_SECONDS = 3;

function ShootPage() {
  const navigate = useNavigate();
  const { shots, addShot, resetShots, totalShots, shotGroups, shotGroupOf, layout } = usePhotos();
  const { videoRef, ready, error, facing, capture } = useCamera("user");

  const [count, setCount] = useState(COUNTDOWN_SECONDS);
  /** 값이 바뀌면 1초 타이머를 처음부터 다시 시작한다 */
  const [timerKey, setTimerKey] = useState(0);
  const [flash, setFlash] = useState(false);
  const shotIndex = shots.length;
  const done = shotIndex >= totalShots;
  // 이번 장이 속한 비율 묶음. 프리뷰와 캡처를 그 비율로 맞춘다 (큰 칸 → 작은 칸 순)
  const group = shotGroups[shotGroupOf[Math.min(shotIndex, totalShots - 1)] ?? 0];
  const captureRatio = group.ratio;
  const groupStart = shotGroupOf.indexOf(shotGroupOf[Math.min(shotIndex, totalShots - 1)]);
  const groupProgress = Math.min(shotIndex - groupStart, group.shotCount);
  // 이번 컷이 들어갈 칸(묶음 안에서 순서대로)의 장식(테크모 등)을 촬영 영역에 그대로 겹쳐 보여준다
  const targetSlotIndex = targetSlotForShot(layout, Math.min(shotIndex, totalShots - 1));
  const targetSlot = layout.slots[targetSlotIndex];
  const overlays = (layout.decor ?? []).filter((d) => d.clip === targetSlotIndex);
  const capturingRef = useRef(false);

  const takeShot = useCallback(() => {
    if (capturingRef.current || done) return;
    const dataUrl = capture(captureRatio);
    if (!dataUrl) return;
    capturingRef.current = true;
    setFlash(true);
    addShot(dataUrl);
    window.setTimeout(() => {
      setFlash(false);
      capturingRef.current = false;
    }, 220);
    setCount(COUNTDOWN_SECONDS);
  }, [addShot, capture, captureRatio, done]);

  // 카운트다운 타이머
  useEffect(() => {
    if (!ready || done) return;
    const id = window.setInterval(() => {
      setCount((c) => c - 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [ready, done, shotIndex, timerKey]);

  useEffect(() => {
    if (count <= 0 && ready && !done) takeShot();
  }, [count, ready, done, takeShot]);

  // 촬영 완료 시 선택 화면으로
  useEffect(() => {
    if (done) {
      const id = window.setTimeout(() => navigate("/select", { replace: true }), 500);
      return () => window.clearTimeout(id);
    }
  }, [done, navigate]);

  const handleBack = () => {
    resetShots();
    navigate("/", { replace: true });
  };

  return (
    <div className="shoot-page">
      <div
        className="shoot-page__viewport"
        style={{ aspectRatio: String(captureRatio), width: `min(100%, calc(72dvh * ${captureRatio}))` }}
      >
        <video
          ref={videoRef}
          className={["shoot-page__preview", facing === "user" ? "shoot-page__preview--mirrored" : ""].join(" ").trim()}
          autoPlay
          playsInline
          muted
        />
        {overlays.map((d, k) => (
          <img key={k} src={d.image} alt="" className="shoot-page__decor" style={rectInSlot(d, targetSlot)} />
        ))}
      </div>
      {group.label && (
        <div className="shoot-page__group">
          {group.label} 사진 {Math.min(groupProgress + 1, group.shotCount)}/{group.shotCount}
        </div>
      )}
      {flash && <div className="shoot-page__flash" />}
      {error && <p className="shoot-page__error">{error}</p>}

      <BackButton onClick={handleBack} light />

      <div className="shoot-page__countdown" key={`${shotIndex}-${count}`}>
        {Math.max(count, 0)}
      </div>

      <div className="shoot-page__controls">
        <button type="button" className="shoot-page__side" onClick={() => setCount((c) => c + EXTRA_SECONDS)}>
          <Icon name="timer-plus" size={26} />
          <span>시간 늘리기</span>
        </button>

        <div className="shoot-page__center">
          <div className="shoot-page__progress">
            {shotIndex}/{totalShots}
          </div>
          <button
            type="button"
            className="shoot-page__now"
            onClick={() => {
              // 누른 순간부터 정확히 3초: 카운트를 3으로 맞추고 타이머를 재시작
              setCount(QUICK_SECONDS);
              setTimerKey((k) => k + 1);
            }}
            disabled={!ready || done}
          >
            바로 촬영
          </button>
        </div>
      </div>
    </div>
  );
}

export default ShootPage;
