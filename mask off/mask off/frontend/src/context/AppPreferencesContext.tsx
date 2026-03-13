import { createContext, useContext, useState, type ReactNode } from "react";

type AppPreferencesValue = {
  voiceAutoplay: boolean;
  setVoiceAutoplay: (value: boolean) => void;
};

const AppPreferencesContext = createContext<AppPreferencesValue | null>(null);
const STORAGE_KEY = "mask-off-voice-autoplay";


function getInitialVoiceAutoplay() {
  return localStorage.getItem(STORAGE_KEY) === "true";
}

export function AppPreferencesProvider({ children }: { children: ReactNode }) {
  const [voiceAutoplay, setVoiceAutoplayState] = useState(getInitialVoiceAutoplay);

  const setVoiceAutoplay = (value: boolean) => {
    setVoiceAutoplayState(value);
    localStorage.setItem(STORAGE_KEY, String(value));
  };

  return (
    <AppPreferencesContext.Provider value={{ voiceAutoplay, setVoiceAutoplay }}>
      {children}
    </AppPreferencesContext.Provider>
  );
}

export function useAppPreferences() {
  const value = useContext(AppPreferencesContext);
  if (!value) {
    throw new Error("useAppPreferences must be used inside AppPreferencesProvider");
  }
  return value;
}
