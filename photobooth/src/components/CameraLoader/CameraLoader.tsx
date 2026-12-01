import "./CameraLoader.scss";

interface CameraLoaderProps {
  label?: string;
}

/** 카메라가 켜지기 전 칸에 보여주는 표시: 콩콩 뛰는 점 3개 + 문구 */
function CameraLoader({ label = "카메라 켜는 중" }: CameraLoaderProps) {
  return (
    <div className="camera-loader" role="status" aria-live="polite">
      <div className="camera-loader__dots" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <p className="camera-loader__label">{label}</p>
    </div>
  );
}

export default CameraLoader;
