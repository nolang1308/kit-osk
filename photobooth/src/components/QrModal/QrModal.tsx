import { useEffect, useState } from "react";
import QRCode from "qrcode";
import Modal from "../Modal/Modal";
import PrimaryButton from "../PrimaryButton/PrimaryButton";
import "./QrModal.scss";

export type QrStatus = "loading" | "ready" | "error";

interface QrModalProps {
  open: boolean;
  status: QrStatus;
  /** status 가 ready 일 때 QR 에 담을 주소 */
  url?: string;
  /** 닫기를 누른 뒤 첫 화면으로 돌아가기까지 남은 초. null 이면 아직 닫지 않은 상태 */
  leaveCount?: number | null;
  onClose: () => void;
  onRetry: () => void;
}

/** 업로드 진행 → QR 표시 → 닫기 카운트다운 모달 */
function QrModal({ open, status, url, leaveCount = null, onClose, onRetry }: QrModalProps) {
  const [qr, setQr] = useState<string | null>(null);
  const leaving = leaveCount !== null;

  useEffect(() => {
    if (!url) {
      setQr(null);
      return;
    }
    let cancelled = false;
    QRCode.toDataURL(url, { errorCorrectionLevel: "M", margin: 1, width: 640, color: { dark: "#111111", light: "#ffffff" } })
      .then((d) => {
        if (!cancelled) setQr(d);
      })
      .catch(() => {
        if (!cancelled) setQr(null);
      });
    return () => {
      cancelled = true;
    };
  }, [url]);

  return (
    <Modal open={open} onClose={onClose}>
      <div className="qr-modal">
        {leaving ? (
          <>
            <h2 className="qr-modal__title">
              {Math.max(leaveCount, 0)}초 뒤에
              <br />첫 화면으로 돌아가요!
            </h2>
            <div className="qr-modal__count" key={leaveCount} aria-live="assertive">
              {Math.max(leaveCount, 0)}
            </div>
            <p className="qr-modal__desc">이용해 주셔서 감사해요</p>
          </>
        ) : (
          <>
            {status === "loading" && (
              <>
                <h2 className="qr-modal__title">사진을 준비하고 있어요</h2>
                <div className="qr-modal__spinner" aria-hidden="true" />
                <p className="qr-modal__desc">잠시만 기다려 주세요</p>
              </>
            )}

            {status === "ready" && (
              <>
                <h2 className="qr-modal__title">휴대폰으로 QR을 찍어요!</h2>
                <div className="qr-modal__code">{qr && <img src={qr} alt="사진 다운로드 QR 코드" />}</div>
                <p className="qr-modal__desc">
                  카메라 앱으로 QR을 비추면 사진이 열려요.
                  <br />
                  사진을 길게 눌러 저장하세요.
                </p>
              </>
            )}

            {status === "error" && (
              <>
                <h2 className="qr-modal__title">앗, 사진을 올리지 못했어요</h2>
                <p className="qr-modal__desc">인터넷 연결을 확인하고 다시 시도해 주세요.</p>
                <PrimaryButton size="lg" onClick={onRetry}>
                  다시 시도
                </PrimaryButton>
              </>
            )}

            <PrimaryButton size="lg" variant="secondary" className="qr-modal__close" onClick={onClose}>
              닫기
            </PrimaryButton>
          </>
        )}
      </div>
    </Modal>
  );
}

export default QrModal;
