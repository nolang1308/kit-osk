import { useNavigate } from "react-router-dom";
import Icon from "../Icon/Icon";
import "./BackButton.scss";

interface BackButtonProps {
  to?: string;
  onClick?: () => void;
  light?: boolean;
}

function BackButton({ to, onClick, light }: BackButtonProps) {
  const navigate = useNavigate();

  const handleClick = () => {
    if (onClick) {
      onClick();
      return;
    }
    if (to) {
      navigate(to, { replace: true });
      return;
    }
    navigate(-1);
  };

  return (
    <button
      type="button"
      className={["back-button", light ? "back-button--light" : ""].join(" ").trim()}
      onClick={handleClick}
      aria-label="뒤로가기"
    >
      <Icon name="chevron-left" size={26} />
    </button>
  );
}

export default BackButton;
