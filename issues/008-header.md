# #8 [组件] header 模板结构缺失

- 状态：已处理（2026-12-09）
- 作者：@dowell2020
- 创建：2026-12-08
- 标签：无
- 线上：<https://github.com/funxdata/template/issues/8>

## 原始描述

### 背景

样式库已有对应样式，`@funxdata/template` 缺少模板，developer 页面无法按模块调试，业务侧需要手写结构。

### 样式源

`styles/components/header.scss`

### 关键 class

`vg-headers-doc`、`.logo`、`.name`、`.nav`、`vg-headers-preview-*`

### 参考实现

- - Pico：`<header>` landmark + `nav`；<https://picocss.com/docs/landmarks-section>
- - Bootstrap：`.navbar` / `.navbar-brand` / `.navbar-nav` / `.navbar-toggler[aria-expanded]`；<https://getbootstrap.com/docs/5.3/components/navbar/>

### 建议模板

扩展已有的 `tpl_page_header`

### 备注

`tpl_page_header` 目前内容为空/待确认，需要标题、导航、右侧操作插槽；移动端菜单需要 `aria-expanded` 与遮罩。

### 验收

- [ ] 单独加载对应 scss 后模板可正常渲染
- [ ] 关键 class 与 `aria-*` 状态输出正确
- [ ] 与 developer 仓库的模块入口共用同一套结构

## 线上讨论

线上暂无评论（同步于 2026-12-09）。

## 位置

优先扩展 `comps/page/tpl.ts` 的 `tpl_page_header`；若 `vg-headers-*` 实际是站点级头，则新增 `comps/header/tpl.ts` 并导出 `tpl_header`。

## 现状

`tpl_page_header` 目前只输出 `tpl-page-header`、标题/副标题与 `actions`，没有 logo、主导航、右侧操作插槽或移动端菜单；与 issue 要求的 `vg-headers-doc`、`.logo`、`.name`、`.nav`、`vg-headers-preview-*` 并不一致。

## 影响

业务侧无法复用站点头结构；移动端菜单的 `aria-expanded` 与遮罩容易漏写；已有的 `tpl_page_header` 也无法覆盖该场景而导致重复实现。

## 建议

先确认 `vg-headers-*` 是站点头还是文档预览头。若是站点头，新增 `tpl_header`，接收 `logo`、`name`、`nav`、`actions`、`menuOpen`；移动端按钮输出 `aria-expanded` / `aria-controls`，遮罩单独输出。保留 `tpl_page_header` 现有 API 不变，避免破坏现有页面模板。

## 验收标准

- [ ] 现有 `tpl_page_header` 调用不被破坏
- [ ] 移动端 `aria-expanded` 与遮罩结构正确
- [ ] 单独加载对应 scss 后模板可正常渲染
- [ ] 关键 class 与 `aria-*` 状态输出正确
- [ ] 与 developer 仓库的模块入口共用同一套结构
- [ ] 只输出 class 与结构，不写颜色值或内联样式
- [ ] 在 `docs/components.md` 补充模板清单

## 处理结果

- 已实现：`comps/header/tpl.ts`
- 已导出：`comps/index.ts` / `element/index.ts`（按所在层）
- 已注册：`src/templates.ts`
- 文档与示例：[`../docs/comps/header.md`](../docs/comps/header.md)
- 验收项已按模板结构与 `aria-*` 输出覆盖；样式细节以 stylesheet 为准。
