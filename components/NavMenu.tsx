"use client";

import { useEffect, useState, type CSSProperties } from "react";
import Link from "next/link";
import type { NavGroup } from "@/lib/locale";

type Props = {
  groups: NavGroup[];
  menuLabel: string;
  closeLabel: string;
};

/**
 * 单个无框菜单按钮 + 品牌绿→黄渐变展开面板，栏目分区呈现。
 * 栏目暂为占位（不跳转），点击即关闭菜单。
 */
export default function NavMenu({ groups, menuLabel, closeLabel }: Props) {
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

  // 为逐条淡入计算全局序号（跨分区连续递增）
  let order = 0;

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
          <div className="menu-groups">
            {groups.map((g) => (
              <section className="menu-group" key={g.title}>
                <h2
                  className="menu-group-title"
                  style={{ "--i": order++ } as CSSProperties}
                >
                  {g.title}
                </h2>
                <ul>
                  {g.items.map((item) => (
                    <li key={item.slug} style={{ "--i": order++ } as CSSProperties}>
                      <Link
                        href={`/${item.slug}`}
                        className="menu-item"
                        onClick={() => setOpen(false)}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </nav>
      </div>
    </>
  );
}
