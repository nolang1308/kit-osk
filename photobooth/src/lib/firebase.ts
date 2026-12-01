import { initializeApp, getApps } from "firebase/app";
import { getStorage } from "firebase/storage";

// Firebase 웹 앱 설정 (cheonji-jumak / kit-osk). 공개돼도 되는 값이며 접근 제어는 Storage 규칙이 담당한다.
export const firebaseConfig = {
  apiKey: "AIzaSyAH3DDl2b8mHPQnBcZN7K1lRle3ULveQjM",
  authDomain: "cheonji-jumak.firebaseapp.com",
  projectId: "cheonji-jumak",
  storageBucket: "cheonji-jumak.firebasestorage.app",
  messagingSenderId: "638646681440",
  appId: "1:638646681440:web:3c9436f7164baf240fe805",
};

export const firebaseApp = getApps()[0] ?? initializeApp(firebaseConfig);
export const storage = getStorage(firebaseApp);
