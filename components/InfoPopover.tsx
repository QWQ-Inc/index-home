"use client";

import { useEffect, useRef, useState } from "react";
import { toast } from "@/lib/toast";

type Props = {
  value: string; // 触发处显示的文本（注册号 / LEI）
  title: string;
  copyText: string;
  copyLabel: string;
  copiedLabel: string;
  verifyHref: string;
  verifyLabel: string;
  // 图片版（如 Delaware 实体详情）
  image?: string;
  imageAlt?: string;
  // 文字版（如 LEI 代码 + 说明）
  code?: string;
  desc?: string;
  mono?: boolean; // 触发处用等宽字体（LEI 较长）
};

export default function InfoPopover({
  value,
  title,
  copyText,
  copyLabel,
  copiedLabel,
  verifyHref,
  verifyLabel,
  image,
  imageAlt,
  code,
  desc,
  mono,
}: Props) {
  const [hover, setHover] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [didCopy, setDidCopy] = useState(false);
  const wrapRef = useRef<HTMLSpanElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const open = hover || pinned;

  const cancelClose = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };
  const openHover = () => {
    cancelClose();
    setHover(true);
  };
  // 延迟关闭，留出时间让鼠标从触发点移到弹窗里（否则穿过缝隙就关了）
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setHover(false), 180);
  };

  useEffect(() => () => cancelClose(), []);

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
      toast(copiedLabel, "success");
    } catch {}
  };

  return (
    <span
      className="regpop"
      ref={wrapRef}
      onMouseEnter={openHover}
      onMouseLeave={scheduleClose}
    >
      <button
        type="button"
        className={mono ? "regpop-trigger regpop-trigger-mono" : "regpop-trigger"}
        aria-expanded={open}
        aria-label={title}
        onClick={() => setPinned((v) => !v)}
        onFocus={openHover}
        onBlur={scheduleClose}
      >
        {value}
        <svg className="regpop-i" width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
          <circle cx="12" cy="8" r="1.3" fill="currentColor" />
          <path d="M12 11v6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>

      {open && (
        <span className="regpop-card" role="dialog" aria-label={title}>
          <span className="regpop-head">{title}</span>

          {image ? (
            <img className="regpop-img" src={image} alt={imageAlt} />
          ) : (
            <span className="regpop-text">
              {code && <span className="regpop-code">{code}</span>}
              {desc && <span className="regpop-desc">{desc}</span>}
            </span>
          )}

          <span className="regpop-actions">
            <button type="button" className="regpop-copy" onClick={doCopy}>
              <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
                <rect x="9" y="9" width="11" height="11" rx="1.5" fill="none" stroke="currentColor" strokeWidth="2" />
                <path d="M5 15V5a1 1 0 0 1 1-1h10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              {didCopy ? copiedLabel : copyLabel}
            </button>
            <a className="regpop-verify" href={verifyHref} target="_blank" rel="noreferrer">
              {verifyLabel}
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
