import { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import GlassCard from "../components/GlassCard";
import PageShell from "../components/PageShell";
import ThemeSwitcher from "../components/ThemeSwitcher";
import { useTheme } from "../context/ThemeContext";
import { generateEmotionalResponse, type GenerateResponse } from "../lib/api";

const MAX_CHARS = 500;

const moods = [
  { id: "heart", emoji: "💖", label: "Heart" },
  { id: "smile", emoji: "🙂", label: "Smile" },
  { id: "neutral", emoji: "😐", label: "Neutral" },
  { id: "cloud", emoji: "☁️", label: "Cloud" },
  { id: "sad", emoji: "😔", label: "Sad" },
  { id: "lightning", emoji: "⚡", label: "Lightning" },
] as const;

export default function ExpressionScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const { theme } = useTheme();

  const prefilledText = (location.state as { seedText?: string } | null)?.seedText ?? "";

  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [feelingText, setFeelingText] = useState(prefilledText);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const canContinue = useMemo(() => feelingText.trim().length > 0, [feelingText]);

  async function handleSubmit() {
    const text = feelingText.trim();
    if (!text) {
      return;
    }

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const responseData: GenerateResponse = await generateEmotionalResponse(text);

      navigate("/response", {
        state: {
          text,
          mood: selectedMood,
          responseData,
        },
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Could not reach the backend";
      setErrorMessage(message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <PageShell className="flex items-center justify-center">
      <ThemeSwitcher />

      <section className="fade-scale-in relative w-full">
        <button
          onClick={() => navigate(-1)}
          className={`mb-4 rounded-full border border-white/30 bg-white/15 px-4 py-2 text-sm ${theme.buttonText} backdrop-blur-xl transition hover:scale-105`}
        >
          ← Back
        </button>

        <GlassCard className="p-5 sm:p-6">
          <div className="flex flex-wrap gap-2 sm:gap-3">
            {moods.map((mood) => {
              const active = selectedMood === mood.id;
              return (
                <button
                  key={mood.id}
                  aria-label={mood.label}
                  title={mood.label}
                  onClick={() => setSelectedMood(mood.id)}
                  className={`rounded-full border px-4 py-2 text-lg transition ${
                    active
                      ? "border-white/60 bg-white/30"
                      : "border-white/25 bg-white/10 hover:bg-white/20"
                  }`}
                >
                  {mood.emoji}
                </button>
              );
            })}
          </div>

          <div className="relative mt-5">
            <textarea
              value={feelingText}
              onChange={(event) => setFeelingText(event.target.value.slice(0, MAX_CHARS))}
              placeholder="Say what is truly on your mind..."
              className={`h-64 w-full resize-none rounded-2xl border border-white/20 bg-white/5 p-4 text-base outline-none placeholder:opacity-70 ${theme.text}`}
            />
            <span className={`absolute bottom-3 right-3 text-xs ${theme.subtext}`}>
              {feelingText.length}/{MAX_CHARS}
            </span>
          </div>

          <button
            onClick={handleSubmit}
            disabled={!canContinue || isSubmitting}
            className={`mt-6 w-full rounded-full bg-white/20 px-6 py-3 text-base font-medium ${theme.buttonText} backdrop-blur-xl transition duration-300 hover:scale-[1.01] hover:bg-white/30 disabled:cursor-not-allowed disabled:opacity-50 ${theme.glow}`}
          >
            {isSubmitting ? "Listening..." : "I’m ready to hear"}
          </button>

          {errorMessage ? (
            <p className="mt-3 text-sm text-rose-200">{errorMessage}</p>
          ) : null}
        </GlassCard>
      </section>
    </PageShell>
  );
}
