import type { ReactNode } from "react";
import { useTheme } from "../context/ThemeContext";

type PageShellProps = {
  children: ReactNode;
  className?: string;
};

export default function PageShell({ children, className = "" }: PageShellProps) {
  const { theme } = useTheme();

  return (
    <main
      style={{ background: theme.background }}
      className={`min-h-screen transition-colors duration-500 ${theme.text}`}
    >
      <div className={`mx-auto min-h-screen w-full max-w-3xl px-5 py-10 sm:px-6 ${className}`}>
        {children}
      </div>
    </main>
  );
}
