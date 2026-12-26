"use client";

import { usePathname } from "next/navigation";

// 按路径 key，使每次路由切换都重新挂载子树并重跑入场动画
// （包括 /business ↔ /investors 这类同属 /[slug] 的切换）。
export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div key={pathname} className="route-fade">
      {children}
    </div>
  );
}
