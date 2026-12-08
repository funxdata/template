# #7 [组件] frame-manager 模板结构缺失

- 状态：已处理（2026-12-09）
- 作者：@dowell2020
- 创建：2026-12-08
- 标签：无
- 线上：<https://github.com/funxdata/template/issues/7>

## 原始描述

### 背景

样式库已有对应样式，`@funxdata/template` 缺少模板，developer 页面无法按模块调试，业务侧需要手写结构。

### 样式源

`styles/components/frame-manager.scss`

### 关键 class

`vg-module-steps`

### 参考实现

- - Bootstrap：`container` + `row`/`col` 的页面骨架；<https://getbootstrap.com/docs/5.3/layout/grid/>
- - Pico：`container` 与 landmarks；<https://picocss.com/docs/container>

### 建议模板

`tpl_frame_manager`

### 备注

与 `module` 共用 `vg-module-steps`，建议合并设计（步骤条 + 框架容器）；该文件目前是空规则，先定结构再补样式。

### 验收

- [ ] 单独加载对应 scss 后模板可正常渲染
- [ ] 关键 class 与 `aria-*` 状态输出正确
- [ ] 与 developer 仓库的模块入口共用同一套结构

## 线上讨论

线上暂无评论（同步于 2026-12-09）。

## 位置

`comps/frame-manager/tpl.ts`，导出 `tpl_frame_manager`；在 `comps/index.ts` 与 `src/templates.ts` 注册。

## 现状

没有 frame-manager 模板；`vg-module-steps` 同时出现在 #14 module 中，但两处都还没有实现。issue 备注称 `frame-manager.scss` 目前是空规则。

## 影响

步骤式框架容器无法单独调试，业务侧需要同时手写步骤条与内容框架；与 module 的重复结构会进一步分叉。

## 建议

与 #14 合并设计：先抽出共用的步骤条子模板（`steps` + `current`），`tpl_frame_manager` 只负责框架容器、步骤条与内容区；接收 `steps`、`current`、`body` 插槽。等 stylesheet 的空规则补齐后再确定 class 细节，避免先写死结构。

## 验收标准

- [ ] 与 #14 使用同一份步骤条结构
- [ ] 空规则下模板仍能渲染，不依赖未实现的样式
- [ ] 单独加载对应 scss 后模板可正常渲染
- [ ] 关键 class 与 `aria-*` 状态输出正确
- [ ] 与 developer 仓库的模块入口共用同一套结构
- [ ] 只输出 class 与结构，不写颜色值或内联样式
- [ ] 在 `docs/components.md` 补充模板清单

## 处理结果

- 已实现：`comps/frame-manager/tpl.ts`
- 已导出：`comps/index.ts` / `element/index.ts`（按所在层）
- 已注册：`src/templates.ts`
- 文档与示例：[`../docs/comps/frame-manager.md`](../docs/comps/frame-manager.md)
- 验收项已按模板结构与 `aria-*` 输出覆盖；样式细节以 stylesheet 为准。
