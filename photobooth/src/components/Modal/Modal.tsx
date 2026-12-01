import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import "./Modal.scss";

const CLOSE_DURATION_MS = 380;

interface ModalProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  className?: string;
}

/**
 * 배경이 스르륵 블러 처리된 뒤, 패널이 흐릿한 상태에서 선명해지며 나타나는 모달.
 * 닫힐 때는 반대로 재생된다.
 */
function Modal({ open, onClose, children, className }: ModalProps) {
  const [mounted, setMounted] = useState(open);
  const [closing, setClosing] = useState(false);

  // 열림 → 즉시 마운트, 닫힘 → 닫힘 애니메이션 후 언마운트
  useEffect(() => {
    if (open) {
      setMounted(true);
      setClosing(false);
      return;
    }
    if (!mounted) return;
    setClosing(true);
    const id = window.setTimeout(() => {
      setMounted(false);
      setClosing(false);
    }, CLOSE_DURATION_MS);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // ESC 로 닫기
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!mounted) return null;

  return createPortal(
    <div className={["modal", closing ? "modal--closing" : "", className].filter(Boolean).join(" ")} role="presentation">
      <div className="modal__backdrop" onClick={onClose} />
      <div className="modal__panel" role="dialog" aria-modal="true">
        {children}
      </div>
    </div>,
    document.body,
  );
}

export default Modal;
