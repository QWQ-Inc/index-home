"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import type { ToastDetail } from "@/lib/toast";

const ICONS: Record<string, JSX.Element> = {
  success: (
    <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
      <path d="m5 12.5 4.2 4.2L19 7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  info: (
    <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="7.5" r="1.3" fill="currentColor" />
      <path d="M12 11v6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  ),
  error: (
    <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 7l10 10M17 7 7 17" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  ),
};

function ToastItem({ t, onDone }: { t: ToastDetail; onDone: () => void }) {
  const [paused, setPaused] = useState(false);
  return (
    <div
      className={`toast toast-${t.kind}`}
      role="status"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <span className="toast-row">
        <span className="toast-icon">{ICONS[t.kind] ?? ICONS.success}</span>
        <span className="toast-msg">{t.message}</span>
      </span>
      <span
        className="toast-bar"
        style={{ animationPlayState: paused ? "paused" : "running" }}
        onAnimationEnd={onDone}
      />
    </div>
  );
}

export default function Toaster() {
  const [mounted, setMounted] = useState(false);
  const [items, setItems] = useState<ToastDetail[]>([]);

  useEffect(() => {
    setMounted(true);
    const onToast = (e: Event) => {
      const detail = (e as CustomEvent<ToastDetail>).detail;
      setItems((prev) => [...prev, detail]);
    };
    window.addEventListener("qwq-toast", onToast);
    return () => window.removeEventListener("qwq-toast", onToast);
  }, []);

  if (!mounted) return null;

  return createPortal(
    <div className="toaster" aria-live="polite">
      {items.map((t) => (
        <ToastItem key={t.id} t={t} onDone={() => setItems((prev) => prev.filter((x) => x.id !== t.id))} />
      ))}
    </div>,
    document.body,
  );
}
