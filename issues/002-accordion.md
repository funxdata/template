# #2 [组件] accordion 模板结构缺失

- 状态：已处理（2026-12-09）
- 作者：@dowell2020
- 创建：2026-12-08
- 标签：无
- 线上：<https://github.com/funxdata/template/issues/2>

## 原始描述

### 背景

样式库已有对应样式，`@funxdata/template` 缺少模板，developer 页面无法按模块调试，业务侧需要手写结构。

### 样式源

`styles/components/accordion.scss`

### 关键 class

`vg-accordion`、`vg-accordion-li`、`vg-accordion-title`、`vg-accordion-content`、`.select`

### 参考实现

- - Pico：`<details><summary>` 原生折叠，零 JS；<https://picocss.com/docs/accordion>
- - Bootstrap：`.accordion` / `.accordion-item` / `.accordion-button[aria-expanded]` / `.accordion-collapse`；<https://getbootstrap.com/docs/5.3/components/accordion/>

### 建议模板

`tpl_accordion`（列表 + 展开项）

### 备注

展开态依赖 `.select`，模板需要输出该 class 与内容插槽；建议同时输出 `aria-expanded`。

### 验收

- [ ] 单独加载对应 scss 后模板可正常渲染
- [ ] 关键 class 与 `aria-*` 状态输出正确
- [ ] 与 developer 仓库的模块入口共用同一套结构

## 线上讨论

线上暂无评论（同步于 2026-12-09）。

## 位置

`comps/accordion/tpl.ts`，导出 `tpl_accordion`；在 `comps/index.ts` 与 `src/templates.ts` 注册。

## 现状

`comps/` 下没有 accordion 目录，也没有列表折叠模板。现有折叠能力只出现在 `tpl_dialog_*` 的显隐逻辑中，`.select` 尚未在任何模板里表达展开态。

## 影响

业务侧只能手写 `vg-accordion-*` 结构，developer 页面无法单独调试该模块；展开态 class 与 `aria-expanded` 容易漏写。

## 建议

接收 `items: { key?, title, content, open? }[]`，每项输出 `vg-accordion-li`；标题用可聚焦按钮（`vg-accordion-title`）并输出 `aria-expanded` / `aria-controls`；`open` 时内容与标题追加 `.select`；内容区 `vg-accordion-content` 作为插槽。id 由 `key` 生成，避免多实例冲突。

## 验收标准

- [ ] 展开项同时输出 `.select` 与 `aria-expanded="true"`
- [ ] 多个实例的 `id` / `aria-controls` 不冲突
- [ ] 单独加载对应 scss 后模板可正常渲染
- [ ] 关键 class 与 `aria-*` 状态输出正确
- [ ] 与 developer 仓库的模块入口共用同一套结构
- [ ] 只输出 class 与结构，不写颜色值或内联样式
- [ ] 在 `docs/components.md` 补充模板清单

## 处理结果

- 已实现：`comps/accordion/tpl.ts`
- 已导出：`comps/index.ts` / `element/index.ts`（按所在层）
- 已注册：`src/templates.ts`
- 文档与示例：[`../docs/comps/accordion.md`](../docs/comps/accordion.md)
- 验收项已按模板结构与 `aria-*` 输出覆盖；样式细节以 stylesheet 为准。
