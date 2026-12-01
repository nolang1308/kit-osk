import { ref, uploadString } from "firebase/storage";
import { firebaseConfig, storage } from "../lib/firebase";

/** 짧은 무작위 id (시간 + 난수, base36) */
function makeId() {
  const t = Date.now().toString(36);
  const r = Math.random().toString(36).slice(2, 8);
  return `${t}${r}`;
}

/**
 * 합성 이미지(dataURL)를 Storage 의 photos/ 에 올리고, 토큰 없이 열리는 공개 URL 을 돌려준다.
 * (storage.rules 에서 photos/ 는 공개 읽기)
 */
export async function uploadPhoto(dataUrl: string): Promise<{ id: string; url: string }> {
  const id = makeId();
  const path = `photos/${id}.jpg`;
  await uploadString(ref(storage, path), dataUrl, "data_url", {
    contentType: "image/jpeg",
    cacheControl: "public, max-age=31536000",
  });
  const url = `https://firebasestorage.googleapis.com/v0/b/${firebaseConfig.storageBucket}/o/${encodeURIComponent(path)}?alt=media`;
  return { id, url };
}
