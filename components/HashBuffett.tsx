"use client";

import { useEffect } from "react";

/**
 * 永久指向：任意页面 URL 带 #buffett（如 https://qwq.us/#buffett）
 * 都跳转到永久纪念页 /buffett。即使以后首页换回公司页，这个入口始终有效。
 */
export default function HashBuffett() {
  useEffect(() => {
    const check = () => {
      if (
        window.location.hash.toLowerCase() === "#buffett" &&
        window.location.pathname !== "/buffett"
      ) {
        window.location.replace("/buffett");
      }
    };
    check();
    window.addEventListener("hashchange", check);
    return () => window.removeEventListener("hashchange", check);
  }, []);

  return null;
}
