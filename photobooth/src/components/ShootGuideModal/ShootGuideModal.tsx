import Icon, { type IconName } from "../Icon/Icon";
import Modal from "../Modal/Modal";
import PrimaryButton from "../PrimaryButton/PrimaryButton";
import "./ShootGuideModal.scss";

interface ShootGuideModalProps {
  open: boolean;
  onClose: () => void;
  onStart: () => void;
}

const STEPS: { icon: IconName; title: string; desc: string }[] = [
  { icon: "frame", title: "프레임을 골라요!", desc: "4×6 네컷, 세로 스트립 등 사진 배치를 골라요." },
  { icon: "camera", title: "촬영을 시작해요!", desc: "6초 카운트다운 뒤 자동으로 찍혀요. 필요한 장수보다 2장 더 찍어요." },
  { icon: "gallery", title: "사진을 골라요!", desc: "찍은 사진 중 마음에 드는 것만 골라 완성해요." },
];

function ShootGuideModal({ open, onClose, onStart }: ShootGuideModalProps) {
  return (
    <Modal open={open} onClose={onClose}>
      <div className="shoot-guide">
        <h2 className="shoot-guide__title">촬영 전에 확인해요!</h2>
        <p className="shoot-guide__subtitle">이렇게 진행돼요</p>

        <ol className="shoot-guide__steps">
          {STEPS.map((step, i) => (
            <li key={step.title} className="shoot-guide__step">
              <span className="shoot-guide__num">{i + 1}</span>
              <Icon name={step.icon} size={30} className="shoot-guide__icon" />
              <span className="shoot-guide__text">
                <strong>{step.title}</strong>
                <small>{step.desc}</small>
              </span>
            </li>
          ))}
        </ol>

        <div className="shoot-guide__actions">
          <PrimaryButton size="lg" onClick={onStart}>
            촬영 시작
          </PrimaryButton>
          <button type="button" className="shoot-guide__close" onClick={onClose}>
            닫기
          </button>
        </div>
      </div>
    </Modal>
  );
}

export default ShootGuideModal;
