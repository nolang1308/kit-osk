import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { LOGO_BLACK } from "../../data/logo";
import "./CameraConnectPage.scss";

const CONNECT_DELAY_MS = 1800;

function CameraConnectPage() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = window.setTimeout(() => navigate("/shoot", { replace: true }), CONNECT_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="connect-page">
      <p className="connect-page__message">곧 촬영이 시작해요!</p>
      <img src={LOGO_BLACK} alt="천지네컷" className="connect-page__logo" />
    </div>
  );
}

export default CameraConnectPage;
