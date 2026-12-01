import { useState } from "react";
import { useNavigate } from "react-router-dom";
import BackButton from "../../components/BackButton/BackButton";
import FourCutFrame from "../../components/FourCutFrame/FourCutFrame";
import LayoutConfirmModal from "../../components/LayoutConfirmModal/LayoutConfirmModal";
import PrimaryButton from "../../components/PrimaryButton/PrimaryButton";
import { LAYOUTS, LAYOUT_CATEGORIES, PAPER_LABEL, type LayoutOption } from "../../data/layouts";
import { SAMPLES } from "../../data/samples";
import { usePhotos } from "../../store/PhotoContext";
import "./LayoutSelectPage.scss";

function LayoutCard({ option, active, onSelect }: { option: LayoutOption; active: boolean; onSelect: () => void }) {
  // 슬롯 수만큼 샘플 사진을 순환해서 채운다
  const photos = option.slots.map((_, i) => SAMPLES[i % SAMPLES.length]);
  return (
    <button
      type="button"
      className={["layout-page__card", active ? "layout-page__card--active" : ""].join(" ").trim()}
      onClick={onSelect}
    >
      <span className="layout-page__preview">
        <FourCutFrame photos={photos} layout={option} />
      </span>
      <span className="layout-page__name">{option.name}</span>
      <span className="layout-page__paper">
        {PAPER_LABEL[option.paper]} · {option.slots.length}컷
      </span>
    </button>
  );
}

function LayoutSelectPage() {
  const navigate = useNavigate();
  const { layoutId, setLayoutId, layout, resetShots } = usePhotos();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const handleConfirm = () => {
    setConfirmOpen(false);
    navigate("/connect");
  };

  const handleBack = () => {
    resetShots();
    navigate("/", { replace: true });
  };

  return (
    <div className="layout-page">
      <BackButton onClick={handleBack} />

      <h1 className="layout-page__title">프레임을 골라요!</h1>

      <div className="layout-page__scroll">
        {LAYOUT_CATEGORIES.map((cat, ci) => {
          const items = LAYOUTS.filter((l) => l.category === cat.id);
          return (
            <section key={cat.id} className="layout-page__section">
              {ci > 0 && <hr className="layout-page__divider" />}
              <h2 className="layout-page__section-title">{cat.label}</h2>
              <div className="layout-page__grid">
                {items.map((l) => (
                  <LayoutCard key={l.id} option={l} active={l.id === layoutId} onSelect={() => setLayoutId(l.id)} />
                ))}
              </div>
            </section>
          );
        })}
      </div>

      <div className="layout-page__action">
        <PrimaryButton size="lg" onClick={() => setConfirmOpen(true)}>
          결정하기
        </PrimaryButton>
      </div>

      <LayoutConfirmModal
        open={confirmOpen}
        layout={layout}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleConfirm}
      />
    </div>
  );
}

export default LayoutSelectPage;
