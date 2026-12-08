# #14 [组件] module 模板结构缺失

- 状态：已处理（2026-12-09）
- 作者：@dowell2020
- 创建：2026-12-08
- 标签：无
- 线上：<https://github.com/funxdata/template/issues/14>

## 原始描述

### 背景

样式库已有对应样式，`@funxdata/template` 缺少模板，developer 页面无法按模块调试，业务侧需要手写结构。

### 样式源

`styles/components/module.scss`

### 关键 class

`vg-module-steps`、`vg-btn`

### 参考实现

- - Bootstrap：`.progress` + `.progress-bar`（步骤条可用进度表达）；<https://getbootstrap.com/docs/5.3/components/progress/>
- - Pico：`<progress>` 原生进度；<https://picocss.com/docs/progress>

### 建议模板

`tpl_module_steps`

### 备注

与 `frame-manager` 共用步骤条，建议一起设计；按钮区固定在模块底部。

### 验收

- [ ] 单独加载对应 scss 后模板可正常渲染
- [ ] 关键 class 与 `aria-*` 状态输出正确
- [ ] 与 developer 仓库的模块入口共用同一套结构

## 线上讨论

线上暂无评论（同步于 2026-12-09）。

## 位置

`comps/module/tpl.ts`，导出 `tpl_module_steps`；在 `comps/index.ts` 与 `src/templates.ts` 注册。

## 现状

没有 module 模板；`vg-module-steps` 与 #7 frame-manager 共用，但两处都还没有实现；模块底部按钮区也没有统一结构。

## 影响

步骤式模块无法复用，业务侧需要重复手写步骤条与底部操作区；与 frame-manager 的结构容易分叉。

## 建议

与 #7 合并设计：先抽步骤条（`steps: { title, status? }[]` + `current`），再提供模块容器与固定底部按钮区；按钮复用 `tpl_action` 或 `button_tpl`；当前步骤输出 `aria-current="step"`。

## 验收标准

- [ ] 步骤条与 #7 共用同一子模板
- [ ] 底部按钮区与内容区滚动互不干扰
- [ ] 当前步骤输出 `aria-current="step"`
- [ ] 单独加载对应 scss 后模板可正常渲染
- [ ] 关键 class 与 `aria-*` 状态输出正确
- [ ] 与 developer 仓库的模块入口共用同一套结构
- [ ] 只输出 class 与结构，不写颜色值或内联样式
- [ ] 在 `docs/components.md` 补充模板清单

## 处理结果

- 已实现：`comps/module/tpl.ts`
- 已导出：`comps/index.ts` / `element/index.ts`（按所在层）
- 已注册：`src/templates.ts`
- 文档与示例：[`../docs/comps/module.md`](../docs/comps/module.md)
- 验收项已按模板结构与 `aria-*` 输出覆盖；样式细节以 stylesheet 为准。
