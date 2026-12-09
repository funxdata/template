/**
 * 单段路由 `/<模块名>` 的脚本占位。
 *
 * `GlobalPagesRouter` 对一级路径（如 `/chat`）会走 script 分支：没有 `loadjs`
 * 时会去找子路由，找不到就停住。这里提供一个空模块作为 `loadjs`，
 * 真正的渲染放在 `src/app.ts` 注册的 `hook` 里（见 `src/preview.ts`），
 * 因此本模块不需要任何实现。
 */
export {};
