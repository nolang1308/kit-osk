import { useEffect, useMemo, useState, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import FourCutFrame from "../../components/FourCutFrame/FourCutFrame";
import PrimaryButton from "../../components/PrimaryButton/PrimaryButton";
import { FILTERS, findFilter } from "../../data/filters";
import { FRAMES, FRAME_CATEGORIES, findFrame, frameBackground } from "../../data/frames";
import { usePhotos } from "../../store/PhotoContext";
import "./StylePage.scss";

type Tab = "frame" | "filter";

/** 배경 묶음 순서 ("전체" 는 제외) */
const FRAME_GROUPS = FRAME_CATEGORIES.filter((c) => c.id !== "all").map((c) => ({
  ...c,
  items: FRAMES.filter((f) => f.category === c.id),
}));

function Option({ active, name, onClick, children }: { active: boolean; name: string; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      className={["style-page__option", active ? "style-page__option--active" : ""].join(" ").trim()}
      onClick={onClick}
    >
      {children}
      <span className="style-page__option-name">{name}</span>
    </button>
  );
}

/** 배경과 필터를 고르는 화면. 선택 완료 → 받기 화면 */
function StylePage() {
  const navigate = useNavigate();
  const { selectedPhotos, selectedCount, frameId, setFrameId, filterId, setFilterId, layout, selectCount } = usePhotos();
  const firstPhoto = useMemo(() => selectedPhotos.find((p) => p !== null) ?? undefined, [selectedPhotos]);
  const [tab, setTab] = useState<Tab>("frame");

  const frame = useMemo(() => findFrame(frameId), [frameId]);
  const filter = useMemo(() => findFilter(filterId), [filterId]);

  useEffect(() => {
    if (selectedCount < selectCount) navigate("/", { replace: true });
  }, [selectedCount, selectCount, navigate]);

  return (
    <div className="style-page">
      <header className="style-page__head">
        <h1 className="style-page__title">배경과 필터를 골라요!</h1>
      </header>

      <div className="style-page__preview">
        <FourCutFrame photos={selectedPhotos} layout={layout} frame={frame} filter={filter.css} />
      </div>

      <section className="style-page__sheet">
        <div className="style-page__segment" role="tablist">
          {(
            [
              ["frame", "배경"],
              ["filter", "필터"],
            ] as [Tab, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={tab === id}
              className={["style-page__seg", tab === id ? "style-page__seg--active" : ""].join(" ").trim()}
              onClick={() => setTab(id)}
            >
              {label}
            </button>
          ))}
        </div>

        {/* 두 패널을 같은 자리에 겹쳐 두고 보이는 쪽만 바꾼다. 시트 높이가 탭에 따라 변하지 않아 미리보기가 튀지 않는다 */}
        <div className="style-page__panels">
          <div
            className={["style-page__panel", tab === "frame" ? "" : "style-page__panel--hidden"].join(" ").trim()}
            aria-hidden={tab !== "frame"}
            inert={tab !== "frame"}
          >
            {/* 배경: 단색 / 그라데이션 / 패턴 / 사진 묶음. 각 묶음은 세로 3줄로 채우고 옆으로 이어진다 */}
            <div className="style-page__groups-scroll">
              <div className="style-page__groups">
                {FRAME_GROUPS.map((g) => (
                  <section key={g.id} className="style-page__group">
                    <h3 className="style-page__group-label">{g.label}</h3>
                    <div className="style-page__group-grid">
                      {g.items.map((f) => (
                        <Option key={f.id} active={f.id === frameId} name={f.name} onClick={() => setFrameId(f.id)}>
                          <span className="style-page__swatch" style={{ background: frameBackground(f) }} />
                        </Option>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            </div>
          </div>
          <div
            className={["style-page__panel", tab === "filter" ? "" : "style-page__panel--hidden"].join(" ").trim()}
            aria-hidden={tab !== "filter"}
            inert={tab !== "filter"}
          >
            <div className="style-page__options">
              {FILTERS.map((f) => (
                <Option key={f.id} active={f.id === filterId} name={f.label} onClick={() => setFilterId(f.id)}>
                  <span className="style-page__swatch">
                    {firstPhoto && <img src={firstPhoto} alt="" style={{ filter: f.css }} />}
                  </span>
                </Option>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="style-page__actions">
        <PrimaryButton size="xl" className="primary-button--compact" onClick={() => navigate("/download")}>
          선택 완료
        </PrimaryButton>
      </div>
    </div>
  );
}

export default StylePage;
