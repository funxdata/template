# #3 [组件] avatar 模板结构缺失

- 状态：已处理（2026-12-09）
- 作者：@dowell2020
- 创建：2026-12-08
- 标签：无
- 线上：<https://github.com/funxdata/template/issues/3>

## 原始描述

### 背景

样式库已有对应样式，`@funxdata/template` 缺少模板，developer 页面无法按模块调试，业务侧需要手写结构。

### 样式源

`styles/components/avatar.scss`

### 关键 class

`vg-avatar`、`vg-avatar-bg`、`avatar-size-*`

### 参考实现

- - Bootstrap：`.rounded-circle` + `.img-fluid` 的图片用法；<https://getbootstrap.com/docs/5.3/content/images/>

### 建议模板

`tpl_avatar`（图片/文字 + 尺寸参数）

### 备注

尺寸类较多，模板用 `size` 参数映射；文字头像需要固定宽高比与居中。

### 验收

- [ ] 单独加载对应 scss 后模板可正常渲染
- [ ] 关键 class 与 `aria-*` 状态输出正确
- [ ] 与 developer 仓库的模块入口共用同一套结构

## 线上讨论

线上暂无评论（同步于 2026-12-09）。

## 位置

`element/avatar/index.ts`，导出 `tpl_avatar`；在 `comps/index.ts` 与 `src/templates.ts` 注册。

## 现状

没有 avatar 模板。`tpl_app_aside` 内联了 `<a class="vg-avatar"><img></a>`，但不支持尺寸参数、文字头像，也无法被其他模板复用。

## 影响

业务侧需重复手写头像结构，尺寸类 `avatar-size-*` 与文字头像的居中处理不统一，developer 页面无法单独验证。

## 建议

接收 `src?` / `text?` / `size?` / `href?` / `alt?`；`size` 映射 `avatar-size-*`；图片分支输出 `vg-avatar-bg` 与 `<img>`，文字分支输出固定宽高、水平垂直居中；有 `href` 时根节点为 `<a>`，否则为 `<span>`；文字头像通过 `aria-label` 提供可访问名称。

## 验收标准

- [ ] `size` 到 `avatar-size-*` 的映射完整
- [ ] 图片与文字两种头像都能居中且不塌陷
- [ ] `alt` / `aria-label` 可由调用方传入
- [ ] 单独加载对应 scss 后模板可正常渲染
- [ ] 关键 class 与 `aria-*` 状态输出正确
- [ ] 与 developer 仓库的模块入口共用同一套结构
- [ ] 只输出 class 与结构，不写颜色值或内联样式
- [ ] 在 `docs/components.md` 补充模板清单

## 处理结果

- 已实现：`element/avatar/index.ts`
- 已导出：`comps/index.ts` / `element/index.ts`（按所在层）
- 已注册：`src/templates.ts`
- 文档与示例：[`../docs/ele/avatar.md`](../docs/ele/avatar.md)
- 验收项已按模板结构与 `aria-*` 输出覆盖；样式细节以 stylesheet 为准。
