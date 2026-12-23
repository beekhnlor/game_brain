import { createRoot } from "react-dom/client";
import "@fontsource/mitr/500.css";
import "@fontsource/mitr/700.css";
import "@fontsource/mali/400.css";
import "@fontsource/mali/600.css";
import "./index.css";
import { applyTheme, loadProfile } from "./utils/profile.js";
import App from "./App.jsx";

applyTheme(loadProfile().theme);

createRoot(document.getElementById("root")).render(<App />);

// ลงทะเบียน Service Worker เฉพาะโหมด production เพื่อให้ติดตั้งลงมือถือเป็นแอป PWA ได้จริง
if (import.meta.env.PROD && "serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}
