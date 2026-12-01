import type { FrameStyle } from "../components/FourCutFrame/FourCutFrame";
import type { LayoutOption } from "../data/layouts";
import { logoFor } from "../data/logo";

/** 상대 단위 → px 배율. 4x6(1000) → 1200px, 스트립(500) → 600px. 둘 다 300dpi */
const SCALE = 1.2;

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function drawCover(ctx: CanvasRenderingContext2D, img: HTMLImageElement, x: number, y: number, w: number, h: number) {
  const r = Math.max(w / img.width, h / img.height);
  const dw = img.width * r;
  const dh = img.height * r;
  ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
}

/** 화면 프레임(FourCutFrame)과 같은 레이아웃으로 인화용 이미지를 합성해 JPEG dataURL 반환 */
export async function composeFourCut(
  photos: string[],
  layout: LayoutOption,
  frame: FrameStyle,
  filter: string,
): Promise<string> {
  const W = Math.round(layout.width * SCALE);
  const H = Math.round(layout.height * SCALE);
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("canvas unsupported");

  // 배경(프레임)
  if (frame.image) {
    const bg = await loadImage(frame.image);
    drawCover(ctx, bg, 0, 0, W, H);
  } else {
    ctx.fillStyle = frame.background;
    ctx.fillRect(0, 0, W, H);
  }

  // 사진 슬롯
  const images = await Promise.all(photos.slice(0, layout.slots.length).map(loadImage));
  const decor = layout.decor ?? [];
  const decorImages = await Promise.all(decor.map((d) => loadImage(d.image)));
  ctx.save();
  ctx.filter = filter || "none";
  layout.slots.forEach((slot, i) => {
    const img = images[i];
    if (!img) return;
    const x = slot.x * SCALE;
    const y = slot.y * SCALE;
    const w = slot.w * SCALE;
    const h = slot.h * SCALE;
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    drawCover(ctx, img, x, y, w, h);
    ctx.restore();
  });
  ctx.restore();

  // 장식: 칸 안 장식은 그 칸으로 잘라서, 나머지는 프레임 위에
  decor.forEach((d, i) => {
    const img = decorImages[i];
    ctx.save();
    if (d.clip !== undefined) {
      const s = layout.slots[d.clip];
      ctx.beginPath();
      ctx.rect(s.x * SCALE, s.y * SCALE, s.w * SCALE, s.h * SCALE);
      ctx.clip();
    }
    ctx.drawImage(img, d.x * SCALE, d.y * SCALE, d.w * SCALE, d.h * SCALE);
    ctx.restore();
  });

  // 로고 (로고 영역 중앙, 높이 = logo.size)
  const { logo } = layout;
  const logoImg = await loadImage(logoFor(frame.dark));
  const lh = logo.size * SCALE;
  const lw = (logoImg.width / logoImg.height) * lh;
  ctx.drawImage(logoImg, (logo.x + logo.w / 2) * SCALE - lw / 2, (logo.y + logo.h / 2) * SCALE - lh / 2, lw, lh);

  return canvas.toDataURL("image/jpeg", 0.95);
}
