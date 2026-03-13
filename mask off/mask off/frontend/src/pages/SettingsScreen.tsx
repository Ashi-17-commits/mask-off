import { useNavigate } from "react-router-dom";
import GlassCard from "../components/GlassCard";
import PageShell from "../components/PageShell";
import ThemeSwitcher from "../components/ThemeSwitcher";
import { THEMES } from "../config/themes";
import { useAppPreferences } from "../context/AppPreferencesContext";
import { useTheme } from "../context/ThemeContext";

export default function SettingsScreen() {
  const navigate = useNavigate();
  const { themeId, setTheme, theme } = useTheme();
  const { voiceAutoplay, setVoiceAutoplay } = useAppPreferences();

  return (
    <PageShell>
      <ThemeSwitcher />

      <section className="fade-scale-in mx-auto w-full max-w-2xl pt-8">
        <button
          onClick={() => navigate(-1)}
          className={`mb-6 rounded-full border border-white/30 bg-white/15 px-4 py-2 text-sm ${theme.buttonText} backdrop-blur-xl transition hover:scale-105`}
        >
          ← Back
        </button>

        <GlassCard className="p-5">
          <h2 className="text-lg font-medium">Theme</h2>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {THEMES.map((item) => {
              const active = item.id === themeId;
              return (
                <button
                  key={item.id}
                  onClick={() => setTheme(item.id)}
                  className={`rounded-2xl border px-4 py-3 text-left transition ${
                    active
                      ? "border-white/60 bg-white/30"
                      : "border-white/25 bg-white/10 hover:bg-white/20"
                  }`}
                >
                  <p className="text-sm font-medium">{item.name}</p>
                </button>
              );
            })}
          </div>
        </GlassCard>

        <GlassCard className="mt-4 p-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-medium">Voice Autoplay</h2>
              <p className={`mt-1 text-sm ${theme.subtext}`}>
                Automatically play voice support on response screen.
              </p>
            </div>

            <button
              onClick={() => setVoiceAutoplay(!voiceAutoplay)}
              className={`relative h-8 w-14 rounded-full transition ${
                voiceAutoplay ? "bg-white/50" : "bg-white/20"
              }`}
              aria-label="Toggle voice autoplay"
            >
              <span
                className={`absolute top-1 h-6 w-6 rounded-full bg-white transition ${
                  voiceAutoplay ? "left-7" : "left-1"
                }`}
              />
            </button>
          </div>
        </GlassCard>

        <GlassCard className="mt-4 p-5">
          <h2 className="text-lg font-medium">Privacy</h2>
          <p className={`mt-2 text-sm leading-relaxed ${theme.subtext}`}>
            MASK OFF is built as an emotional safe space. Keep entries private on your own
            device and share only when you choose.
          </p>
        </GlassCard>

        <GlassCard className="mt-4 p-5">
          <h2 className="text-lg font-medium">About</h2>
          <p className={`mt-2 text-sm leading-relaxed ${theme.subtext}`}>
            MASK OFF is a mindful mental wellness interface designed to help you express,
            reflect, and reconnect with emotional clarity.
          </p>
        </GlassCard>
      </section>
    </PageShell>
  );
}
