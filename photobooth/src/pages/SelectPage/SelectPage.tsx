import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import FourCutFrame from "../../components/FourCutFrame/FourCutFrame";
import PrimaryButton from "../../components/PrimaryButton/PrimaryButton";
import { findFrame } from "../../data/frames";
import { targetSlotForShot } from "../../data/layouts";
import { rectInSlot } from "../../utils/rect";
import { usePhotos } from "../../store/PhotoContext";
import "./SelectPage.scss";

function SelectPage() {
  const navigate = useNavigate();
  const { shots, selected, selectedCount, toggleSelect, selectedPhotos, layout, selectCount, frameId, shotGroups, shotGroupOf } =
    usePhotos();

  // 촬영본이 없으면 처음으로
  useEffect(() => {
    if (shots.length === 0) navigate("/", { replace: true });
  }, [shots.length, navigate]);

  return (
    <div className="select-page">
      <div className="select-page__preview">
        <FourCutFrame
          photos={selectedPhotos}
          layout={layout}
          frame={findFrame(frameId)}
          onCellClick={(cell) => {
            // 칸 순서 = 선택 순서. 해당 촬영본을 선택 해제한다
            const shotIndex = selected[cell];
            if (shotIndex !== null && shotIndex !== undefined) toggleSelect(shotIndex);
          }}
        />
      </div>

      <div className="select-page__bottom">
        <h2 className="select-page__heading">
          사진 선택 ({selectedCount}/{selectCount})
        </h2>

        <div className="select-page__strip">
          {shots.map((src, i) => {
            const order = selected.indexOf(i);
            const isSelected = order >= 0;
            // 장식 프레임이면 촬영 때 보여준 칸의 장식을 썸네일에도 겹친다
            const slotIndex = targetSlotForShot(layout, i);
            const decor = (layout.decor ?? []).filter((d) => d.clip === slotIndex);
            return (
              <button
                key={i}
                type="button"
                className={["select-page__thumb", isSelected ? "select-page__thumb--selected" : ""].join(" ").trim()}
                style={{ aspectRatio: String(shotGroups[shotGroupOf[i] ?? 0]?.ratio ?? 3 / 4) }}
                onClick={() => toggleSelect(i)}
              >
                <img src={src} alt={`촬영 ${i + 1}`} />
                {decor.map((d, k) => (
                  <img key={k} src={d.image} alt="" className="select-page__decor" style={rectInSlot(d, layout.slots[slotIndex])} />
                ))}
                {isSelected && <span className="select-page__badge">{order + 1}</span>}
              </button>
            );
          })}
        </div>

        <PrimaryButton size="lg" disabled={selectedCount < selectCount} onClick={() => navigate("/style")}>
          다음
        </PrimaryButton>
      </div>
    </div>
  );
}

export default SelectPage;
