import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import FourCutFrame from "../../components/FourCutFrame/FourCutFrame";
import Icon from "../../components/Icon/Icon";
import PrimaryButton from "../../components/PrimaryButton/PrimaryButton";
import QrModal, { type QrStatus } from "../../components/QrModal/QrModal";
import { findFilter } from "../../data/filters";
import { findFrame } from "../../data/frames";
import { usePhotos } from "../../store/PhotoContext";
import { composeFourCut } from "../../utils/composeImage";
import { uploadPhoto } from "../../utils/uploadImage";
import "./DownloadPage.scss";

/** QR 모달을 닫은 뒤 첫 화면으로 돌아가기까지의 카운트다운(초) */
const LEAVE_SECONDS = 3;

/** 완성본을 받는 화면: QR 코드로 사진 받기 */
function DownloadPage() {
  const navigate = useNavigate();
  const { selectedPhotos, selectedCount, frameId, filterId, layout, selectCount, resetShots } = usePhotos();
  const photos = useMemo(() => selectedPhotos.filter((p): p is string => p !== null), [selectedPhotos]);
  const frame = useMemo(() => findFrame(frameId), [frameId]);
  const filter = useMemo(() => findFilter(filterId), [filterId]);

  // QR: 합성 → 업로드 → 공개 URL. 같은 설정이면 한 번 올린 URL 을 재사용한다
  const [qrOpen, setQrOpen] = useState(false);
  const [qrStatus, setQrStatus] = useState<QrStatus>("loading");
  const [qrUrl, setQrUrl] = useState<string | undefined>();
  const uploadedRef = useRef<{ key: string; url: string } | null>(null);
  const uploadKey = `${layout.id}|${frameId}|${filterId}|${photos.join("").length}`;

  // 닫기 → 남은 초를 세다가 0 이 되면 전부 초기화하고 첫 화면으로
  const [leaveCount, setLeaveCount] = useState<number | null>(null);
  const leaving = leaveCount !== null;

  useEffect(() => {
    if (selectedCount < selectCount) navigate("/", { replace: true });
  }, [selectedCount, selectCount, navigate]);

  useEffect(() => {
    if (leaveCount === null) return;
    if (leaveCount <= 0) {
      resetShots();
      navigate("/", { replace: true });
      return;
    }
    const id = window.setTimeout(() => setLeaveCount((c) => (c === null ? null : c - 1)), 1000);
    return () => window.clearTimeout(id);
  }, [leaveCount, resetShots, navigate]);

  const startQr = async () => {
    setQrOpen(true);
    if (uploadedRef.current?.key === uploadKey) {
      setQrUrl(uploadedRef.current.url);
      setQrStatus("ready");
      return;
    }
    setQrStatus("loading");
    setQrUrl(undefined);
    try {
      const dataUrl = await composeFourCut(photos, layout, frame, filter.css);
      const { url } = await uploadPhoto(dataUrl);
      uploadedRef.current = { key: uploadKey, url };
      setQrUrl(url);
      setQrStatus("ready");
    } catch (e) {
      console.warn("upload failed", e);
      setQrStatus("error");
    }
  };

  const handleClose = () => {
    if (leaving) return;
    setLeaveCount(LEAVE_SECONDS);
  };

  return (
    <div className="download-page">
      <header className="download-page__head">
        <h1 className="download-page__title">완성됐어요!</h1>
        <p className="download-page__subtitle">사진을 받아가세요</p>
      </header>

      <div className="download-page__preview">
        <FourCutFrame photos={selectedPhotos} layout={layout} frame={frame} filter={filter.css} />
      </div>

      <div className="download-page__actions">
        <PrimaryButton size="xl" className="primary-button--compact" icon={<Icon name="qr" size={34} />} onClick={startQr}>
          QR 코드로 사진 받기
        </PrimaryButton>
      </div>

      <QrModal
        open={qrOpen}
        status={qrStatus}
        url={qrUrl}
        leaveCount={leaveCount}
        onClose={handleClose}
        onRetry={startQr}
      />
    </div>
  );
}

export default DownloadPage;
