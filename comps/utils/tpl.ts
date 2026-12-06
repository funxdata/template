import type { Tpl } from "@funxdata/pages/tplstype";

/**
 * 读取由 pages 运行时注入到 `globalThis` 的 TplToHtml。
 *
 * 不在模块顶层缓存，避免运行时尚未加载时把 undefined 永久保存下来。
 */
export const getTpl = (): Tpl => {
  // deno-lint-ignore no-explicit-any
  const tpl = (globalThis as any)["TplToHtml"] as Tpl | undefined;
  if (!tpl) {
    throw new Error(
      "[template] TplToHtml 未注入，请确认页面已加载 @funxdata/pages 运行时",
    );
  }
  return tpl;
};
