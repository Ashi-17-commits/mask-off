import { useState } from "react";
import { THEMES } from "../config/themes";
import { useTheme } from "../context/ThemeContext";

export default function ThemeSwitcher() {
  const [isOpen, setIsOpen] = useState(false);
  const { themeId, theme, setTheme } = useTheme();

  return (
    <div className="fixed right-4 top-4 z-50 sm:right-6 sm:top-6">
      <button
        onClick={() => setIsOpen((value) => !value)}
        className={`rounded-full border border-white/30 bg-white/20 px-4 py-2 text-sm ${theme.buttonText} backdrop-blur-xl transition hover:scale-105`}
      >
        Theme
      </button>

      {isOpen && (
        <div className="mt-2 w-60 rounded-2xl border border-white/25 bg-white/15 p-2 backdrop-blur-xl">
          {THEMES.map((item) => {
            const active = item.id === themeId;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setTheme(item.id);
                  setIsOpen(false);
                }}
                className={`mb-1 w-full rounded-xl px-3 py-2 text-left text-sm transition ${
                  active
                    ? "bg-white/35 text-white"
                    : "bg-white/10 text-white/90 hover:bg-white/20"
                }`}
              >
                {item.name}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
