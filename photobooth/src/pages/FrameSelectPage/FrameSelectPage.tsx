import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import BackButton from "../../components/BackButton/BackButton";
import FourCutFrame from "../../components/FourCutFrame/FourCutFrame";
import PrimaryButton from "../../components/PrimaryButton/PrimaryButton";
import { FRAMES, FRAME_CATEGORIES, findFrame, frameBackground, type FrameCategory } from "../../data/frames";
import { SAMPLES } from "../../data/samples";
import { usePhotos } from "../../store/PhotoContext";
import "./FrameSelectPage.scss";

type Category = FrameCategory | "all";

function FrameSelectPage() {
  const navigate = useNavigate();
  const { frameId, setFrameId, resetShots, layout } = usePhotos();
  const [category, setCategory] = useState<Category>("all");

  const frame = useMemo(() => findFrame(frameId), [frameId]);
  const visible = useMemo(
    () => (category === "all" ? FRAMES : FRAMES.filter((f) => f.category === category)),
    [category],
  );

  const handleBack = () => {
    resetShots();
    navigate("/", { replace: true });
  };

  return (
    <div className="frame-page">
      <BackButton onClick={handleBack} />

      <h1 className="frame-page__title">프레임을 골라요!</h1>

      <div className="frame-page__preview">
        <FourCutFrame photos={SAMPLES} layout={layout} frame={frame} />
      </div>
      <p className="frame-page__caption">{frame.name}</p>

      <div className="frame-page__chips">
        {FRAME_CATEGORIES.map((c) => (
          <button
            key={c.id}
            type="button"
            className={["frame-page__chip", c.id === category ? "frame-page__chip--active" : ""].join(" ").trim()}
            onClick={() => setCategory(c.id)}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="frame-page__grid">
        {visible.map((f) => (
          <button
            key={f.id}
            type="button"
            className={["frame-page__item", f.id === frameId ? "frame-page__item--active" : ""].join(" ").trim()}
            onClick={() => setFrameId(f.id)}
          >
            <span
              className="frame-page__swatch"
              style={{ background: frameBackground(f) }}
            />
            <span className="frame-page__name">{f.name}</span>
          </button>
        ))}
      </div>

      <div className="frame-page__action">
        <PrimaryButton size="lg" onClick={() => navigate("/connect")}>
          이 프레임으로 촬영하기
        </PrimaryButton>
      </div>
    </div>
  );
}

export default FrameSelectPage;
