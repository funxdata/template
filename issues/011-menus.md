# #11 [组件] menus 模板结构缺失

- 状态：已处理（2026-12-09）
- 作者：@dowell2020
- 创建：2026-12-08
- 标签：无
- 线上：<https://github.com/funxdata/template/issues/11>

## 原始描述

### 背景

样式库已有对应样式，`@funxdata/template` 缺少模板，developer 页面无法按模块调试，业务侧需要手写结构。

### 样式源

`styles/components/menus.scss`

### 关键 class

`vg-menus`、`menus-bars`、`.select`、`icons`、`text`

### 参考实现

- - Pure：`.pure-menu` / `.pure-menu-item` / `.pure-menu-selected` / `.pure-menu-vertical`；<https://purecss.io/menus/>
- - Bootstrap：`.nav` / `.nav-link.active` / `.nav-item`；<https://getbootstrap.com/docs/5.3/components/navs-tabs/>

### 建议模板

`tpl_menus`

### 备注

可复用 `tpl_app_aside` 的菜单项结构；选中项加 `aria-current="page"`。

### 验收

- [ ] 单独加载对应 scss 后模板可正常渲染
- [ ] 关键 class 与 `aria-*` 状态输出正确
- [ ] 与 developer 仓库的模块入口共用同一套结构

## 线上讨论

线上暂无评论（同步于 2026-12-09）。

## 位置

`comps/menus/tpl.ts`，导出 `tpl_menus`；在 `comps/index.ts` 与 `src/templates.ts` 注册。

## 现状

`tpl_app_aside` 已有侧栏菜单（`tpl-aside-menus` / `tpl-aside-item`），但没有 `vg-menus`、`menus-bars`、`.select`、`icons`、`text` 的通用菜单模板。

## 影响

业务侧无法复用横向/通用菜单，选中态与 `aria-current` 需要手写；与侧栏菜单的结构可能继续分叉。

## 建议

复用 `NavItem` 数据形状，输出 `<nav class="vg-menus"><ul class="menus-bars">`；项内使用 `icons` + `text`，选中项追加 `.select` 与 `aria-current="page"`；支持横向/纵向参数。若与 `tpl_app_aside` 结构重复，先抽菜单项子模板再复用。

## 验收标准

- [ ] 选中项输出 `aria-current="page"`
- [ ] 横向菜单的溢出处理由样式负责，模板不写内联样式
- [ ] 单独加载对应 scss 后模板可正常渲染
- [ ] 关键 class 与 `aria-*` 状态输出正确
- [ ] 与 developer 仓库的模块入口共用同一套结构
- [ ] 只输出 class 与结构，不写颜色值或内联样式
- [ ] 在 `docs/components.md` 补充模板清单

## 处理结果

- 已实现：`comps/menus/tpl.ts`
- 已导出：`comps/index.ts` / `element/index.ts`（按所在层）
- 已注册：`src/templates.ts`
- 文档与示例：[`../docs/comps/menus.md`](../docs/comps/menus.md)
- 验收项已按模板结构与 `aria-*` 输出覆盖；样式细节以 stylesheet 为准。
