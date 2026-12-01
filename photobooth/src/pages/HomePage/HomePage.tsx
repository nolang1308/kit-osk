import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import CameraLoader from "../../components/CameraLoader/CameraLoader";
import FaceBubbles from "../../components/FaceBubbles/FaceBubbles";
import FourCutFrame from "../../components/FourCutFrame/FourCutFrame";
import PrimaryButton from "../../components/PrimaryButton/PrimaryButton";
import ShootGuideModal from "../../components/ShootGuideModal/ShootGuideModal";
import { usePhotos } from "../../store/PhotoContext";
import titleSvg from "../../assets/title.svg";
import { LAYOUTS } from "../../data/layouts";
import { useCamera } from "../../hooks/useCamera";
import { useFaceDetection } from "../../hooks/useFaceDetection";
import "./HomePage.scss";

const BUBBLE_PHRASES = ["사랑해", "너무 예뻐", "천지 주막 짱", "많이 좋아해", "우리 사진찍자!"];
const PHRASE_ROTATE_MS = 2800;

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const HOME_LAYOUT = LAYOUTS[0];

function HomePage() {
  const navigate = useNavigate();
  const { resetShots } = usePhotos();
  const [guideOpen, setGuideOpen] = useState(false);
  // 홈에서도 카메라를 미리 켜서 프레임 안에 실시간으로 보여준다 (권한 없으면 샘플 사진)
  const { videoRef, stream, ready, error } = useCamera("user");
  const live = ready ? stream : null;

  // 얼굴 감지 → 말풍선. 얼굴이 새로 나타날 때와 일정 간격마다 문구를 섞는다
  const faces = useFaceDetection(videoRef, !!live);
  const hasFace = faces.length > 0;
  const [phrases, setPhrases] = useState(() => shuffle(BUBBLE_PHRASES));
  useEffect(() => {
    if (!hasFace) return;
    setPhrases(shuffle(BUBBLE_PHRASES));
    const id = window.setInterval(() => setPhrases(shuffle(BUBBLE_PHRASES)), PHRASE_ROTATE_MS);
    return () => window.clearInterval(id);
  }, [hasFace]);
  const videoRatio = useMemo(() => {
    const v = videoRef.current;
    return v && v.videoWidth > 0 ? v.videoWidth / v.videoHeight : 4 / 3;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [videoRef, hasFace]);

  const handleStart = () => {
    setGuideOpen(false);
    resetShots();
    navigate("/layout");
  };

  return (
    <div className="home-page">
      <h1 className="home-page__title">
        <img src={titleSvg} alt="천지네컷" className="home-page__title-img" />
      </h1>

      {/* 남는 높이를 채우는 무대. 카드는 그 안에서 높이(또는 폭)에 맞춰 커진다 */}
      <div className="home-page__stage">
        <div className="home-page__sample-card">
          <FourCutFrame
            photos={[]}
            layout={HOME_LAYOUT}
            stream={live}
            mirrored={!!live}
            bordered={false}
            className="four-cut--flush"
            emptyCell={<CameraLoader label={error ? "카메라를 켤 수 없어요" : "카메라 켜는 중"} />}
          />
          <FaceBubbles faces={faces} phrases={phrases} videoRatio={videoRatio} layout={HOME_LAYOUT} mirrored />
        </div>
      </div>

      <div className="home-page__action">
        <PrimaryButton size="xl" onClick={() => setGuideOpen(true)}>
          촬영하러 가기
        </PrimaryButton>
      </div>

      {/* 얼굴 감지용 숨은 비디오 (display:none 이면 프레임이 갱신되지 않아 크기만 줄인다) */}
      <video ref={videoRef} className="home-page__probe" autoPlay playsInline muted />

      <ShootGuideModal open={guideOpen} onClose={() => setGuideOpen(false)} onStart={handleStart} />
    </div>
  );
}

export default HomePage;
