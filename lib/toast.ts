// 轻量全局提示：通过自定义事件触发，<Toaster/> 监听并渲染。
export type ToastKind = "success" | "info" | "error";

export type ToastDetail = {
  id: number;
  message: string;
  kind: ToastKind;
};

export function toast(message: string, kind: ToastKind = "success") {
  if (typeof window === "undefined") return;
  const detail: ToastDetail = { id: Date.now() + Math.random(), message, kind };
  window.dispatchEvent(new CustomEvent<ToastDetail>("qwq-toast", { detail }));
}
