import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import GlassCard from "../components/GlassCard";
import PageShell from "../components/PageShell";
import ThemeSwitcher from "../components/ThemeSwitcher";
import { useAppPreferences } from "../context/AppPreferencesContext";
import { useTheme } from "../context/ThemeContext";
import { generateVoiceSupport, type GenerateResponse } from "../lib/api";

const placeholderContent = {
  validation: "You are carrying a lot right now, and it makes sense that this feels heavy.",
  metaphor: "Your mind is like a stormy sky that is slowly opening for light again.",
  suggestion: "Try one deep breath in for 4 counts and out for 6 counts, three times.",
  share: "I’m having a hard moment and could use a little support. Just listening would mean a lot.",
};

export default function ResponseScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const { theme } = useTheme();
  const { voiceAutoplay } = useAppPreferences();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isGeneratingVoice, setIsGeneratingVoice] = useState(false);
  const [voiceError, setVoiceError] = useState("");
  const [audioSource, setAudioSource] = useState("");

  const flowState = (location.state as {
    text?: string;
    responseData?: GenerateResponse;
  } | null);

  const textFromFlow = flowState?.text?.trim();
  const responseData = flowState?.responseData;

  const cardData = useMemo(() => {
    if (!responseData && !textFromFlow) {
      return placeholderContent;
    }
    return responseData ?? placeholderContent;
  }, [responseData, textFromFlow]);

  const voiceText = useMemo(
    () => [cardData.validation, cardData.metaphor, cardData.suggestion].join(" "),
    [cardData]
  );

  async function playVoiceSupport() {
    setVoiceError("");

    try {
      if (audioRef.current && audioSource) {
        await audioRef.current.play();
        return;
      }

      setIsGeneratingVoice(true);
      const nextAudioSource = await generateVoiceSupport(voiceText);
      const audio = new Audio(nextAudioSource);
      audioRef.current = audio;
      setAudioSource(nextAudioSource);
      await audio.play();
    } catch (error) {
      const message = error instanceof Error ? error.message : "Could not generate voice support";
      setVoiceError(message);
    } finally {
      setIsGeneratingVoice(false);
    }
  }

  useEffect(() => {
    if (!voiceAutoplay || !responseData) {
      return;
    }

    playVoiceSupport();
  }, [voiceAutoplay, responseData]);

  return (
    <PageShell>
      <ThemeSwitcher />

      <section className="fade-scale-in mx-auto w-full max-w-2xl pt-8">
        <button
          onClick={() => navigate(-1)}
          className={`mb-4 rounded-full border border-white/30 bg-white/15 px-4 py-2 text-sm ${theme.buttonText} backdrop-blur-xl transition hover:scale-105`}
        >
          ← Back
        </button>

        <div className="space-y-4">
          <GlassCard className="p-5">
            <h2 className="text-sm font-medium uppercase tracking-wide opacity-80">Validation</h2>
            <p className="mt-2 text-base leading-relaxed">{cardData.validation}</p>
          </GlassCard>

          <GlassCard className="p-5">
            <h2 className="text-sm font-medium uppercase tracking-wide opacity-80">Metaphor</h2>
            <p className="mt-2 text-base leading-relaxed">{cardData.metaphor}</p>
          </GlassCard>

          <GlassCard className="p-5">
            <h2 className="text-sm font-medium uppercase tracking-wide opacity-80">Suggestion</h2>
            <p className="mt-2 text-base leading-relaxed">{cardData.suggestion}</p>
          </GlassCard>

          <GlassCard className="p-5">
            <h2 className="text-sm font-medium uppercase tracking-wide opacity-80">Share Message</h2>
            <p className="mt-2 text-base leading-relaxed">{cardData.share}</p>
          </GlassCard>
        </div>
      </section>

      <button
        onClick={playVoiceSupport}
        disabled={isGeneratingVoice}
        className={`fixed bottom-6 right-6 rounded-full border border-white/30 bg-white/20 px-5 py-3 text-sm ${theme.buttonText} backdrop-blur-xl transition hover:scale-105 ${theme.glow}`}
      >
        {isGeneratingVoice ? "Generating voice..." : "🎧 Voice Support"}
      </button>

      {voiceError ? (
        <div className="fixed bottom-24 right-6 max-w-xs rounded-2xl border border-rose-200/40 bg-rose-500/20 px-4 py-3 text-sm text-white backdrop-blur-xl">
          {voiceError}
        </div>
      ) : null}
    </PageShell>
  );
}
