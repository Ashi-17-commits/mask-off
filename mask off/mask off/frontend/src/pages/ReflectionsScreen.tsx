import { useNavigate } from "react-router-dom";
import GlassCard from "../components/GlassCard";
import PageShell from "../components/PageShell";
import ThemeSwitcher from "../components/ThemeSwitcher";
import { useTheme } from "../context/ThemeContext";

const entries = [
  { time: "Today · 9:15 PM", text: "Felt mentally crowded, but writing helped me slow down.", intensity: 4 },
  { time: "Yesterday · 7:42 PM", text: "I felt uncertain all day but calmer in the evening.", intensity: 3 },
  { time: "2 days ago · 10:03 AM", text: "Woke up heavy, then went for a short walk.", intensity: 2 },
  { time: "3 days ago · 11:28 PM", text: "Mind was loud, but deep breathing brought relief.", intensity: 5 },
];

export default function ReflectionsScreen() {
  const navigate = useNavigate();
  const { theme } = useTheme();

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

        <div className="relative pl-10">
          <div className="absolute left-3 top-0 h-full w-px bg-white/30" />

          <div className="space-y-4">
            {entries.map((entry, index) => (
              <div key={entry.time} className="relative">
                <div className="absolute -left-[2.2rem] top-7 h-3 w-3 rounded-full bg-white/70" />

                <GlassCard className="timeline-scroll-card p-5">
                  <p className={`text-xs ${theme.subtext}`}>{entry.time}</p>
                  <p className="mt-2 text-base leading-relaxed">{entry.text}</p>

                  <div className="mt-4 flex gap-1">
                    {[1, 2, 3, 4, 5].map((bar) => (
                      <span
                        key={`${entry.time}-${bar}`}
                        className={`h-1.5 w-8 rounded-full ${
                          bar <= entry.intensity ? "bg-white/80" : "bg-white/25"
                        }`}
                      />
                    ))}
                  </div>
                </GlassCard>

                {index !== entries.length - 1 && <div className="h-1" />}
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
