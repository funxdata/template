# #15 [组件] open-folder 模板结构缺失

- 状态：已处理（2026-12-09）
- 作者：@dowell2020
- 创建：2026-12-08
- 标签：无
- 线上：<https://github.com/funxdata/template/issues/15>

## 原始描述

### 背景

样式库已有对应样式，`@funxdata/template` 缺少模板，developer 页面无法按模块调试，业务侧需要手写结构。

### 样式源

`styles/components/open-folder.scss`

### 关键 class

`vg-open-folder`、`btn-group`、`path`、`vg-breadcrumbs-li`、`vg-open-folder-container`

### 参考实现

- - Bootstrap：`.modal` + `.breadcrumb` 组合；<https://getbootstrap.com/docs/5.3/components/breadcrumb/>
- - Pure：`.pure-menu` 斜杠分隔的面包屑写法；<https://purecss.io/menus/>

### 建议模板

`tpl_open_folder`

### 备注

包含路径面包屑，可复用 `tpl_breadcrumbs`；返回按钮在无上级目录时 `disabled`。

### 验收

- [ ] 单独加载对应 scss 后模板可正常渲染
- [ ] 关键 class 与 `aria-*` 状态输出正确
- [ ] 与 developer 仓库的模块入口共用同一套结构

## 线上讨论

线上暂无评论（同步于 2026-12-09）。

## 位置

`comps/open-folder/tpl.ts`，导出 `tpl_open_folder`；在 `comps/index.ts` 与 `src/templates.ts` 注册。

## 现状

没有 open-folder 模板；已有 `tpl_breadcrumbs` 可以复用，但现有 class 是 `tpl-breadcrumbs`，issue 要求的是 `vg-breadcrumbs-li`，需要先与 stylesheet 对齐。

## 影响

业务侧需要手写目录选择器的按钮组、路径面包屑与内容容器；无上级目录时的禁用态容易遗漏。

## 建议

输出 `<div class="vg-open-folder">`，内部包含 `btn-group`（返回/上级/确认）、`path`（面包屑）与 `vg-open-folder-container` 内容区；接收 `path`、`items`、`canGoUp`；无上级时返回按钮 `disabled` 并设置 `aria-disabled="true"`。复用 `tpl_breadcrumbs` 时通过参数控制 class，或新增 `vg-` 版本。

## 验收标准

- [ ] 无上级目录时返回按钮正确禁用
- [ ] 面包屑与内容区结构符合 stylesheet
- [ ] 单独加载对应 scss 后模板可正常渲染
- [ ] 关键 class 与 `aria-*` 状态输出正确
- [ ] 与 developer 仓库的模块入口共用同一套结构
- [ ] 只输出 class 与结构，不写颜色值或内联样式
- [ ] 在 `docs/components.md` 补充模板清单

## 处理结果

- 已实现：`comps/open-folder/tpl.ts`
- 已导出：`comps/index.ts` / `element/index.ts`（按所在层）
- 已注册：`src/templates.ts`
- 文档与示例：[`../docs/comps/open-folder.md`](../docs/comps/open-folder.md)
- 验收项已按模板结构与 `aria-*` 输出覆盖；样式细节以 stylesheet 为准。
