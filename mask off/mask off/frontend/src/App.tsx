import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import LandingScreen from "./pages/LandingScreen";
import ExpressionScreen from "./pages/ExpressionScreen";
import ResponseScreen from "./pages/ResponseScreen";
import ReflectionsScreen from "./pages/ReflectionsScreen";
import SettingsScreen from "./pages/SettingsScreen";
import { ThemeProvider } from "./context/ThemeContext";
import { AppPreferencesProvider } from "./context/AppPreferencesContext";
import "./styles/animations.css";

export default function App() {
  return (
    <ThemeProvider>
      <AppPreferencesProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<LandingScreen />} />
            <Route path="/express" element={<ExpressionScreen />} />
            <Route path="/response" element={<ResponseScreen />} />
            <Route path="/reflections" element={<ReflectionsScreen />} />
            <Route path="/settings" element={<SettingsScreen />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AppPreferencesProvider>
    </ThemeProvider>
  );
}
