import blackLogoSvg from "../assets/BlackLogo.svg?raw";

function toDataUrl(svg: string) {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

/** 기본 로고 (BlackLogo.svg) */
export const LOGO_BLACK = toDataUrl(blackLogoSvg);

/** 어두운 배경용: 검정 부분만 흰색으로 바꾼 로고 */
export const LOGO_WHITE = toDataUrl(blackLogoSvg.replace(/fill="black"/g, 'fill="#ffffff"'));

/** BlackLogo.svg 의 가로/세로 비율 (274 x 271) */
export const LOGO_ASPECT = 274 / 271;

export function logoFor(dark?: boolean) {
  return dark ? LOGO_WHITE : LOGO_BLACK;
}
