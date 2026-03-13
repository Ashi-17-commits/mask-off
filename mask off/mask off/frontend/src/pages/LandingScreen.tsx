import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import GlassCard from "../components/GlassCard";
import PageShell from "../components/PageShell";
import ThemeSwitcher from "../components/ThemeSwitcher";
import { useTheme } from "../context/ThemeContext";

export default function LandingScreen() {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const [feeling, setFeeling] = useState("");

  return (
    <PageShell className="flex items-center justify-center">
      <ThemeSwitcher />

      <section className="fade-scale-in w-full text-center">
        <h1 className="text-5xl font-semibold tracking-[0.2em] sm:text-6xl">MASK OFF</h1>
        <p className={`mt-4 text-base sm:text-lg ${theme.subtext}`}>
          Express yourself. We hear you.
        </p>

        <GlassCard className="mx-auto mt-8 max-w-2xl p-4 sm:p-6">
          <textarea
            value={feeling}
            onChange={(event) => setFeeling(event.target.value)}
            placeholder="What’s on your mind?"
            className={`h-36 w-full resize-none rounded-2xl bg-white/5 p-4 text-base outline-none placeholder:opacity-70 ${theme.text}`}
          />
        </GlassCard>

        <button
          onClick={() => navigate("/express", { state: { seedText: feeling } })}
          className={`mt-6 rounded-full bg-white/20 px-10 py-3 text-base font-medium ${theme.buttonText} backdrop-blur-xl transition duration-300 hover:scale-[1.02] hover:bg-white/30 ${theme.glow}`}
        >
          Start
        </button>

        <p className={`mt-4 text-sm ${theme.subtext}`}>
          Your space is private. Share what you feel, safely.
        </p>

        <div className={`mt-8 flex items-center justify-center gap-6 text-sm ${theme.subtext}`}>
          <Link to="/reflections" className="transition hover:text-white">
            Your Reflections
          </Link>
          <Link to="/settings" className="transition hover:text-white">
            Settings
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
