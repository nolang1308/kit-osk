# MY4CUT — iPad 인생네컷 앱

React + TypeScript + SCSS로 만든 인생네컷 앱을 Capacitor로 iOS(iPad) 앱으로 패키징합니다.

## 화면 흐름

| 순서 | 라우트 | 화면 | 디자인 파일 |
| --- | --- | --- | --- |
| 1 | `#/` | 첫화면 (프레임 안 실시간 카메라, 얼굴 감지 말풍선, 촬영하기 → 안내 모달) | `design/첫화면.PNG` |
| 2 | `#/layout` | 프레임(사진 배치) 선택 — 4×6 5종, 5×15cm 스트립 2종 | - |
| 3 | `#/connect` | 카메라 연결 ("곧 촬영이 시작해요!") | `design/카메라연결화면.PNG` |
| 4 | `#/shoot` | 촬영 (카운트다운, 포즈 안내, 슬롯 수 + 2장 촬영) | `design/촬영화면.PNG` |
| 5 | `#/select` | 사진 선택 (촬영본 중 슬롯 수만큼) | `design/사진선택화면.PNG` |
| 6 | `#/style` | 배경/필터 선택 → 선택 완료 | `design/사진받는화면.PNG` |
| 7 | `#/download` | 완성본 받기 (QR 코드로 사진 받기 → 닫기 → 3초 카운트다운 후 초기화하고 첫 화면으로) | - |
| - | `#/frame` | 배경(단색/그라데이션/패턴/사진 27종) 선택. 흐름에는 아직 연결하지 않음 | - |

레이아웃은 `src/data/layouts.ts`에 상대 좌표로 정의하며 (캐릭터 등 장식은 `decor` 배열, `clip`으로 칸 안에 가둘 수 있음), 화면 프레임(`FourCutFrame`)과 저장 이미지(`composeImage`)가 같은 데이터를 씁니다.
저장 이미지는 300dpi 기준 4×6은 1200×1800px, 5×15cm 스트립은 600×1800px입니다.

## 구조

```
src/
  components/   공통 컴포넌트 (각 폴더에 .tsx + .scss 분리)
    BackButton/  FaceBubbles/  FourCutFrame/  Icon/  Modal/  PrimaryButton/  ShootGuideModal/
  pages/        화면 7개 (각 폴더에 .tsx + .scss 분리)
    HomePage/  LayoutSelectPage/  FrameSelectPage/  CameraConnectPage/  ShootPage/  SelectPage/  StylePage/  DownloadPage/
  data/         layouts.ts (사진 배치 레이아웃), frames.ts (배경 프레임, SVG 패턴/그라데이션), filters.ts (필터),
                logo.ts (BlackLogo.svg 기반 로고, 어두운 배경용 흰색 버전 자동 생성), samples.ts (샘플 사진)
  hooks/        useCamera.ts (getUserMedia 프리뷰 + 캡처), useFaceDetection.ts (MediaPipe 얼굴 감지)
  store/        PhotoContext.tsx (촬영본 / 선택 / 프레임 상태)
  utils/        composeImage.ts (네컷 합성), saveImage.ts (저장/공유)
  styles/       _variables.scss, _mixins.scss, global.scss
  assets/       샘플 사진, 프레임 스와치
public/mediapipe/ MediaPipe WASM + 얼굴 감지 모델 (오프라인 동작용, 앱 번들에 포함)
ios/            Capacitor iOS 프로젝트 (Xcode)
design/         원본 UI 시안 PNG
```

치수는 iPad Pro 12.9" (2732×2048, 2배율 → 1024×1366pt) 세로 기준으로 시안에서 측정했습니다.

## 개발

```bash
npm install
npm run dev        # 브라우저에서 확인 (카메라 권한 필요)
npm run build      # dist/ 생성
```

## iOS 앱 빌드

```bash
npm run ios        # build → cap sync ios → Xcode 열기
```

Xcode에서 Signing Team을 지정한 뒤 iPad에 실행합니다. 카메라 권한 문구와 세로 고정은 `ios/App/App/Info.plist`에 설정돼 있습니다.

## QR 코드 받기 (Firebase Storage)

- Firebase 프로젝트 `cheonji-jumak`, 버킷 `cheonji-jumak.firebasestorage.app` (서울, asia-northeast3)
- 받기 화면에서 QR 버튼 → 합성 이미지를 `photos/{id}.jpg` 로 업로드 → 공개 URL 을 QR 로 표시
- 접근 규칙은 `storage.rules` (photos/ 공개 읽기, 8MB 이하 이미지 업로드만 허용). 배포: `npx firebase deploy --only storage`
- 웹 앱 설정은 `src/lib/firebase.ts`

## 참고

- 받기 화면의 사진 저장/영상 저장 버튼은 뺐다. 기기 저장용 `src/utils/saveImage.ts`는 남겨 두었지만 지금은 쓰이지 않는다.
