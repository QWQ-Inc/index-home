"use client";

import { useEffect, useState, type CSSProperties } from "react";

type Props = {
  items: string[];
  menuLabel: string;
  closeLabel: string;
};

/**
 * 单个菜单按钮 + 品牌绿→黄渐变展开面板。
 * 栏目暂为占位（不跳转），点击即关闭菜单。
 */
export default function NavMenu({ items, menuLabel, closeLabel }: Props) {
  const [open, setOpen] = useState(false);

  // 打开时锁定背景滚动 + Esc 关闭
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        className={`menu-btn${open ? " is-open" : ""}`}
        aria-label={menuLabel}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="menu-bars" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </button>

      <div
        className={`menu-overlay${open ? " show" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label={menuLabel}
      >
        <button
          type="button"
          className="menu-close"
          aria-label={closeLabel}
          onClick={() => setOpen(false)}
        >
          <span aria-hidden="true">×</span>
        </button>

        <nav className="menu-nav">
          <ul>
            {items.map((label, i) => (
              <li key={label} style={{ "--i": i } as CSSProperties}>
                <button type="button" className="menu-item" onClick={() => setOpen(false)}>
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
}
