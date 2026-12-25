"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "@/components/Icons";
import { site, type Locale } from "@/lib/site";

type Props = {
  lang: Locale;
  onChange: (code: Locale) => void;
  label: string;
};

/** 地球图标 + 下拉语言菜单（母语名 + 英文名 + 当前项打勾）。 */
export default function LangSwitch({ lang, onChange, label }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="lang" ref={ref}>
      <button
        type="button"
        className="lang-btn"
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <Icon name="globe" size={20} />
      </button>

      {open && (
        <div className="lang-menu" role="menu" aria-label={label}>
          <p className="lang-menu-head">{label}</p>
          {site.languages.map((l) => {
            const active = l.code === lang;
            return (
              <button
                key={l.code}
                type="button"
                role="menuitemradio"
                aria-checked={active}
                className={`lang-row${active ? " active" : ""}`}
                onClick={() => {
                  onChange(l.code as Locale);
                  setOpen(false);
                }}
              >
                <span className="lang-names">
                  <span className="lang-native">{l.native}</span>
                  <span className="lang-en">{l.name}</span>
                </span>
                {active && (
                  <span className="lang-check" aria-hidden="true">
                    <Icon name="check" size={18} />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
