# #16 [组件] progress 模板结构缺失

- 状态：已处理（2026-12-09）
- 作者：@dowell2020
- 创建：2026-12-08
- 标签：无
- 线上：<https://github.com/funxdata/template/issues/16>

## 原始描述

### 背景

样式库已有对应样式，`@funxdata/template` 缺少模板，developer 页面无法按模块调试，业务侧需要手写结构。

### 样式源

`styles/components/progress.scss`

### 关键 class

`vg-progresss`、`vg-progresss-bar`、`progress-*`、`vg-progress-circle-module`

### 参考实现

- - Pico：`<progress>` 原生元素；<https://picocss.com/docs/progress>
- - Bootstrap：`.progress` / `.progress-bar` / `.progress-bar-striped` / `.progress-bar-animated`；<https://getbootstrap.com/docs/5.3/components/progress/>

### 建议模板

`tpl_progress`（线形 + 圆形）

### 备注

圆形进度可作为参数切换；自定义进度条需要 `role="progressbar"` 与 `aria-valuenow`。

### 验收

- [ ] 单独加载对应 scss 后模板可正常渲染
- [ ] 关键 class 与 `aria-*` 状态输出正确
- [ ] 与 developer 仓库的模块入口共用同一套结构

## 线上讨论

线上暂无评论（同步于 2026-12-09）。

## 位置

`element/progress/index.ts`，导出 `tpl_progress`；在 `comps/index.ts` 与 `src/templates.ts` 注册。

## 现状

没有 progress 模板；`vg-progresss`（注意 stylesheet 中是三个 s）与 `vg-progress-circle-module` 未在任何模板中使用。

## 影响

业务侧无法复用线形/圆形进度条，`role="progressbar"` 与 `aria-valuenow` 容易漏写；developer 页面无法单独调试。

## 建议

接收 `value`、`max?`、`variant?`（line/circle）、`striped?`、`animated?`；线形输出 `vg-progresss` > `vg-progresss-bar`，圆形输出 `vg-progress-circle-module`；自定义进度条输出 `role="progressbar"`、`aria-valuenow/min/max`；对 `value` 做 0–100 夹取。

## 验收标准

- [ ] `role` 与 `aria-value*` 输出正确
- [ ] 圆形与线形切换不破坏结构
- [ ] `vg-progresss` 拼写与 stylesheet 一致
- [ ] 单独加载对应 scss 后模板可正常渲染
- [ ] 关键 class 与 `aria-*` 状态输出正确
- [ ] 与 developer 仓库的模块入口共用同一套结构
- [ ] 只输出 class 与结构，不写颜色值或内联样式
- [ ] 在 `docs/components.md` 补充模板清单

## 处理结果

- 已实现：`element/progress/index.ts`
- 已导出：`comps/index.ts` / `element/index.ts`（按所在层）
- 已注册：`src/templates.ts`
- 文档与示例：[`../docs/ele/progress.md`](../docs/ele/progress.md)
- 验收项已按模板结构与 `aria-*` 输出覆盖；样式细节以 stylesheet 为准。
