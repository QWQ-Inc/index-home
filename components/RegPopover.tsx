"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";

type Props = {
  title: string;
  imageAlt: string;
  verify: string;
  copy: string;
  copied: string;
};

export default function RegPopover({ title, imageAlt, verify, copy, copied }: Props) {
  const [hover, setHover] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [didCopy, setDidCopy] = useState(false);
  const wrapRef = useRef<HTMLSpanElement>(null);
  const open = hover || pinned;

  // 复制内容：实体名称 + 档案编号（便于到州政府页粘贴查询）
  const copyText = `QWQ INC. ${site.regNo}`;

  useEffect(() => {
    if (!pinned) return;
    const onDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setPinned(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPinned(false);
        setHover(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [pinned]);

  const doCopy = async () => {
    try {
      await navigator.clipboard.writeText(copyText);
      setDidCopy(true);
      setTimeout(() => setDidCopy(false), 1600);
    } catch {}
  };

  return (
    <span
      className="regpop"
      ref={wrapRef}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <button
        type="button"
        className="regpop-trigger"
        aria-expanded={open}
        aria-label={title}
        onClick={() => setPinned((v) => !v)}
        onFocus={() => setHover(true)}
        onBlur={() => setHover(false)}
      >
        {site.regNo}
        <svg className="regpop-i" width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
          <circle cx="12" cy="8" r="1.3" fill="currentColor" />
          <path d="M12 11v6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>

      {open && (
        <span className="regpop-card" role="dialog" aria-label={title}>
          <span className="regpop-head">{title}</span>
          <img className="regpop-img" src={site.regImage} alt={imageAlt} />
          <span className="regpop-actions">
            <button type="button" className="regpop-copy" onClick={doCopy}>
              <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
                <rect x="9" y="9" width="11" height="11" rx="1.5" fill="none" stroke="currentColor" strokeWidth="2" />
                <path d="M5 15V5a1 1 0 0 1 1-1h10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              {didCopy ? copied : copy}
            </button>
            <a
              className="regpop-verify"
              href={site.regSearchUrl}
              target="_blank"
              rel="noreferrer"
            >
              {verify}
              <svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </span>
        </span>
      )}
    </span>
  );
}
