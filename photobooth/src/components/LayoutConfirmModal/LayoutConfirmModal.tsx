import FourCutFrame from "../FourCutFrame/FourCutFrame";
import Modal from "../Modal/Modal";
import PrimaryButton from "../PrimaryButton/PrimaryButton";
import { PAPER_LABEL, type LayoutOption } from "../../data/layouts";
import { SAMPLES } from "../../data/samples";
import "./LayoutConfirmModal.scss";

interface LayoutConfirmModalProps {
  open: boolean;
  layout: LayoutOption;
  onClose: () => void;
  onConfirm: () => void;
}

const PREVIEW_HEIGHT = 460;

/** 고른 프레임을 크게 보여주며 한 번 더 확인하는 모달 */
function LayoutConfirmModal({ open, layout, onClose, onConfirm }: LayoutConfirmModalProps) {
  const photos = layout.slots.map((_, i) => SAMPLES[i % SAMPLES.length]);

  return (
    <Modal open={open} onClose={onClose}>
      <div className="layout-confirm">
        <h2 className="layout-confirm__title">이 프레임이 맞나요?</h2>

        <div className="layout-confirm__preview" style={{ height: PREVIEW_HEIGHT }}>
          <FourCutFrame photos={photos} layout={layout} style={{ width: (PREVIEW_HEIGHT * layout.width) / layout.height }} />
        </div>

        <p className="layout-confirm__name">{layout.name}</p>
        <p className="layout-confirm__paper">
          {PAPER_LABEL[layout.paper]} · {layout.slots.length}컷
        </p>

        <div className="layout-confirm__actions">
          <PrimaryButton size="lg" onClick={onConfirm}>
            네, 이 프레임으로 촬영할게요
          </PrimaryButton>
          <button type="button" className="layout-confirm__back" onClick={onClose}>
            다시 고를게요
          </button>
        </div>
      </div>
    </Modal>
  );
}

export default LayoutConfirmModal;
