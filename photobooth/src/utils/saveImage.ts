import { Capacitor } from "@capacitor/core";
import { Directory, Filesystem } from "@capacitor/filesystem";
import { Share } from "@capacitor/share";

/** 네이티브에서는 공유 시트, 웹에서는 다운로드 */
export async function saveImage(dataUrl: string, fileName = `my4cut-${Date.now()}.jpg`) {
  if (Capacitor.isNativePlatform()) {
    const base64 = dataUrl.split(",")[1];
    const result = await Filesystem.writeFile({
      path: fileName,
      data: base64,
      directory: Directory.Cache,
    });
    await Share.share({ title: "MY4CUT", files: [result.uri] });
    return;
  }

  const a = document.createElement("a");
  a.href = dataUrl;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
}
