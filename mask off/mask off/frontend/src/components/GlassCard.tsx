import type { ReactNode } from "react";

type GlassCardProps = {
  children: ReactNode;
  className?: string;
};

export default function GlassCard({ children, className = "" }: GlassCardProps) {
  return (
    <div
      className={`rounded-3xl border border-white/25 bg-white/12 backdrop-blur-2xl shadow-2xl ${className}`}
    >
      {children}
    </div>
  );
}
