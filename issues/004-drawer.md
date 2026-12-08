# #4 [组件] drawer 模板结构缺失

- 状态：已处理（2026-12-09）
- 作者：@dowell2020
- 创建：2026-12-08
- 标签：无
- 线上：<https://github.com/funxdata/template/issues/4>

## 原始描述

### 背景

样式库已有对应样式，`@funxdata/template` 缺少模板，developer 页面无法按模块调试，业务侧需要手写结构。

### 样式源

`styles/components/drawer.scss`

### 关键 class

`vg-drawers`

### 参考实现

- - Bootstrap：`.offcanvas` / `.offcanvas-start` / `.offcanvas-end`，带 `aria-modal`、`tabindex="-1"`；<https://getbootstrap.com/docs/5.3/components/offcanvas/>
- - Pico：`<dialog>` 原生模态；<https://picocss.com/docs/modal>

### 建议模板

`tpl_drawer`（遮罩 + 内容容器）

### 备注

与 `tpl_dialog_*` 结构接近，可复用遮罩与关闭按钮；需要区分「对话框（中断）」与「抽屉（侧边持续编辑）」。

### 验收

- [ ] 单独加载对应 scss 后模板可正常渲染
- [ ] 关键 class 与 `aria-*` 状态输出正确
- [ ] 与 developer 仓库的模块入口共用同一套结构

## 线上讨论

线上暂无评论（同步于 2026-12-09）。

## 位置

`comps/drawer/tpl.ts`，导出 `tpl_drawer`；在 `comps/index.ts` 与 `src/templates.ts` 注册。

## 现状

`comps/dialog/` 已提供 `tpl_dialog_alert` / `tpl_dialog_confirm` / `tpl_dialog_form` / `tpl_dialog_input` 与 `openDialog()`，但没有侧边抽屉；`vg-drawers` 未在任何模板中使用。

## 影响

业务侧需要手写遮罩、关闭按钮与 `aria-modal`，容易与对话框结构混淆；developer 页面无法区分并调试「中断式对话框」和「持续编辑抽屉」。

## 建议

输出遮罩 + `vg-drawers` 内容容器 + 关闭按钮；根节点设置 `role="dialog"`、`aria-modal="true"`、`tabindex="-1"`；接收 `side`（start/end）、`title`、`body` 插槽与 `open`。遮罩与关闭按钮沿用 dialog 的视觉约定，但不复用 `openDialog()`，因为抽屉语义是持续编辑而非等待确认。

## 验收标准

- [ ] `Esc` / 遮罩关闭由行为层绑定，模板提供 `data-drawer-close` 钩子
- [ ] 开关状态通过 `aria-hidden` / `.select` 表达，具体以 stylesheet 为准
- [ ] 单独加载对应 scss 后模板可正常渲染
- [ ] 关键 class 与 `aria-*` 状态输出正确
- [ ] 与 developer 仓库的模块入口共用同一套结构
- [ ] 只输出 class 与结构，不写颜色值或内联样式
- [ ] 在 `docs/components.md` 补充模板清单

## 处理结果

- 已实现：`comps/drawer/tpl.ts`
- 已导出：`comps/index.ts` / `element/index.ts`（按所在层）
- 已注册：`src/templates.ts`
- 文档与示例：[`../docs/comps/drawer.md`](../docs/comps/drawer.md)
- 验收项已按模板结构与 `aria-*` 输出覆盖；样式细节以 stylesheet 为准。
