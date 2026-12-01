import { HashRouter, Navigate, Route, Routes } from "react-router-dom";
import CameraConnectPage from "./pages/CameraConnectPage/CameraConnectPage";
import FrameSelectPage from "./pages/FrameSelectPage/FrameSelectPage";
import HomePage from "./pages/HomePage/HomePage";
import LayoutSelectPage from "./pages/LayoutSelectPage/LayoutSelectPage";
import DownloadPage from "./pages/DownloadPage/DownloadPage";
import SelectPage from "./pages/SelectPage/SelectPage";
import ShootPage from "./pages/ShootPage/ShootPage";
import StylePage from "./pages/StylePage/StylePage";
import { PhotoProvider } from "./store/PhotoContext";

function App() {
  return (
    <PhotoProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/layout" element={<LayoutSelectPage />} />
          <Route path="/frame" element={<FrameSelectPage />} />
          <Route path="/connect" element={<CameraConnectPage />} />
          <Route path="/shoot" element={<ShootPage />} />
          <Route path="/select" element={<SelectPage />} />
          <Route path="/style" element={<StylePage />} />
          <Route path="/download" element={<DownloadPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </HashRouter>
    </PhotoProvider>
  );
}

export default App;
