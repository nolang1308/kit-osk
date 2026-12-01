import "./Icon.scss";

export type IconName =
  | "chevron-left"
  | "frame"
  | "timer"
  | "camera"
  | "gallery"
  | "home"
  | "print"
  | "instagram"
  | "download"
  | "qr"
  | "flip-camera"
  | "timer-plus"
  | "crown"
  | "chevron-right";

interface IconProps {
  name: IconName;
  size?: number;
  className?: string;
}

const paths: Record<IconName, React.ReactNode> = {
  "chevron-left": <path d="M15 5l-7 7 7 7" />,
  "chevron-right": <path d="M9 5l7 7-7 7" />,
  frame: (
    <>
      <rect x="4" y="2.5" width="16" height="19" rx="1.5" />
      <rect x="6.5" y="5" width="4.6" height="5" />
      <rect x="12.9" y="5" width="4.6" height="5" />
      <rect x="6.5" y="12" width="4.6" height="5" />
      <rect x="12.9" y="12" width="4.6" height="5" />
    </>
  ),
  timer: (
    <>
      <circle cx="12" cy="13.5" r="7.5" />
      <path d="M12 9.5v4M9.5 2.5h5M12 2.5v3.5M18 7l1.5-1.5" />
    </>
  ),
  camera: (
    <>
      <path d="M4 8.5A1.5 1.5 0 0 1 5.5 7h2.2l1.4-2.2h5.8L16.3 7h2.2A1.5 1.5 0 0 1 20 8.5V18a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18z" />
      <circle cx="12" cy="13" r="3.4" />
    </>
  ),
  gallery: (
    <>
      <rect x="3" y="6" width="15" height="13" rx="1.5" />
      <path d="M6 3.5h13A1.5 1.5 0 0 1 20.5 5v11" />
      <path d="M3 16l4.2-4.2 3.2 3.2 2.6-2.6L18 17" />
      <circle cx="13.5" cy="10" r="1.3" />
    </>
  ),
  home: (
    <>
      <path d="M4 11.5 12 4.5l8 7V19a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19z" />
      <path d="M10 20.5v-5.5h4v5.5" />
    </>
  ),
  print: (
    <>
      <path d="M7 8.5V4h10v4.5" />
      <rect x="4" y="8.5" width="16" height="8" rx="1.5" />
      <path d="M7 14h10v6H7z" />
    </>
  ),
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17" cy="7" r="0.8" fill="currentColor" stroke="none" />
    </>
  ),
  download: (
    <>
      <path d="M12 4v11M7.5 10.5 12 15l4.5-4.5" />
      <path d="M4.5 16.5v2A1.5 1.5 0 0 0 6 20h12a1.5 1.5 0 0 0 1.5-1.5v-2" />
    </>
  ),
  qr: (
    <>
      <rect x="4" y="4" width="6.5" height="6.5" rx="1" />
      <rect x="13.5" y="4" width="6.5" height="6.5" rx="1" />
      <rect x="4" y="13.5" width="6.5" height="6.5" rx="1" />
      <path d="M13.5 13.5h3v3h-3zM19 13.5h1M20 17.5v2.5h-6.5v-1.5" />
    </>
  ),
  "flip-camera": (
    <>
      <path d="M4 8.5A1.5 1.5 0 0 1 5.5 7h2.2l1.4-2.2h5.8L16.3 7h2.2A1.5 1.5 0 0 1 20 8.5V18a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18z" />
      <path d="M9 13a3 3 0 0 1 5.4-1.8M15 13a3 3 0 0 1-5.4 1.8" />
      <path d="M14.6 9.6v1.8h-1.8M9.4 16.4v-1.8h1.8" />
    </>
  ),
  "timer-plus": (
    <>
      <circle cx="11" cy="12" r="8" />
      <path d="M11 7.5V12l3 2" />
      <path d="M18.5 15.5v5M16 18h5" />
    </>
  ),
  crown: (
    <>
      <path d="M4.5 8.5 8 12l4-6 4 6 3.5-3.5L18 18H6z" />
    </>
  ),
};

function Icon({ name, size = 24, className }: IconProps) {
  return (
    <svg
      className={["icon", className].filter(Boolean).join(" ")}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

export default Icon;
