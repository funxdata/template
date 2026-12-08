# #17 [组件] tooltip 模板结构缺失

- 状态：已处理（2026-12-09）
- 作者：@dowell2020
- 创建：2026-12-08
- 标签：无
- 线上：<https://github.com/funxdata/template/issues/17>

## 原始描述

### 背景

样式库已有对应样式，`@funxdata/template` 缺少模板，developer 页面无法按模块调试，业务侧需要手写结构。

### 样式源

`styles/components/tooltip.scss`

### 关键 class

`vg-tooltip`、`tooltip-position-top/right/left`

### 参考实现

- - Pico：`data-tooltip` + `aria-label`；<https://picocss.com/docs/tooltip>
- - Bootstrap：`.tooltip` / `.tooltip-inner` / `.bs-tooltip-*`，由 JS 生成；<https://getbootstrap.com/docs/5.3/components/tooltips/>

### 建议模板

`tpl_tooltip`

### 备注

位置用参数映射，内容通过插槽；触发元素需要可聚焦并设置 `aria-describedby`。

### 验收

- [ ] 单独加载对应 scss 后模板可正常渲染
- [ ] 关键 class 与 `aria-*` 状态输出正确
- [ ] 与 developer 仓库的模块入口共用同一套结构

## 线上讨论

线上暂无评论（同步于 2026-12-09）。

## 位置

`element/tooltip/index.ts`，导出 `tpl_tooltip`；在 `comps/index.ts` 与 `src/templates.ts` 注册。

## 现状

没有 tooltip 模板；`vg-tooltip`、`tooltip-position-*` 未在任何模板中使用。

## 影响

业务侧需要手写触发元素与提示层，`aria-describedby` 与键盘聚焦容易遗漏；developer 页面无法单独调试。

## 建议

接收 `content`、`position`（top/right/left/bottom）与 `trigger` 插槽；触发器必须可聚焦（`<button>` 或 `tabindex="0"`），并设置 `aria-describedby` 指向 tooltip id；提示层输出 `role="tooltip"`，位置映射到 `tooltip-position-*`；默认依赖 CSS `:hover` / `:focus-visible` 展示，不绑定 JS。

## 验收标准

- [ ] `aria-describedby` 与 tooltip 的 id 对应
- [ ] 键盘聚焦时提示可见
- [ ] 四个位置参数都能映射
- [ ] 单独加载对应 scss 后模板可正常渲染
- [ ] 关键 class 与 `aria-*` 状态输出正确
- [ ] 与 developer 仓库的模块入口共用同一套结构
- [ ] 只输出 class 与结构，不写颜色值或内联样式
- [ ] 在 `docs/components.md` 补充模板清单

## 处理结果

- 已实现：`element/tooltip/index.ts`
- 已导出：`comps/index.ts` / `element/index.ts`（按所在层）
- 已注册：`src/templates.ts`
- 文档与示例：[`../docs/ele/tooltip.md`](../docs/ele/tooltip.md)
- 验收项已按模板结构与 `aria-*` 输出覆盖；样式细节以 stylesheet 为准。
