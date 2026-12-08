# #5 [组件] dropdown 模板结构缺失

- 状态：已处理（2026-12-09）
- 作者：@dowell2020
- 创建：2026-12-08
- 标签：无
- 线上：<https://github.com/funxdata/template/issues/5>

## 原始描述

### 背景

样式库已有对应样式，`@funxdata/template` 缺少模板，developer 页面无法按模块调试，业务侧需要手写结构。

### 样式源

`styles/components/dropdown.scss`

### 关键 class

`vg-dropdown`、`dropdowns-header`、`dropdowns-btn`、`dropdowns-value`、`deletetxt`、`.select`、`.disabled`

### 参考实现

- - Pico：`<details>` 包 `role="menu"` 的列表；<https://picocss.com/docs/dropdown>
- - Pure：`.pure-menu` + `.pure-menu-has-children`；<https://purecss.io/menus/>
- - Bootstrap：`.dropdown` / `.dropdown-toggle[aria-expanded]` / `.dropdown-menu` / `.dropdown-item`；<https://getbootstrap.com/docs/5.3/components/dropdowns/>

### 建议模板

`tpl_dropdown`（触发器 + 菜单项）

### 备注

template 已有 `select_option`，可参考其选项结构；`deletetxt` 对应危险操作项，需要分隔线。

### 验收

- [ ] 单独加载对应 scss 后模板可正常渲染
- [ ] 关键 class 与 `aria-*` 状态输出正确
- [ ] 与 developer 仓库的模块入口共用同一套结构

## 线上讨论

线上暂无评论（同步于 2026-12-09）。

## 位置

`comps/dropdown/tpl.ts`，导出 `tpl_dropdown`；在 `comps/index.ts` 与 `src/templates.ts` 注册。

## 现状

`comps/select/tpl.ts` 的 `selecttpl` 已有 `vg-dropdowns-modules`、`vg-dropdowns-content`、`vg-dropdowns-li`，并由 `select_option()` 绑定事件；但没有 `vg-dropdown` 的通用「触发器 + 菜单」模板，也没有 header、危险项与分隔线结构。

## 影响

业务侧无法直接复用下拉菜单结构，`deletetxt`、`.disabled` 等状态需要手写；与已有 select 的 class 命名存在漂移风险。

## 建议

先与 stylesheet 核对 `vg-dropdown` 与现有 `vg-dropdowns-*` 的命名差异。模板接收 `trigger` 与 `items: { label, value?, danger?, disabled?, dividerBefore? }[]`；触发器输出 `dropdowns-btn` 与 `aria-haspopup="menu"` / `aria-expanded`；菜单 `role="menu"`，项 `role="menuitem"`；`danger` 输出 `deletetxt`，分组前输出分隔线；`disabled` 输出 `.disabled` 与 `aria-disabled="true"`。

## 验收标准

- [ ] 菜单项角色与 `aria-expanded` 可切换
- [ ] 危险项与分隔线结构正确，禁用项不可聚焦
- [ ] 单独加载对应 scss 后模板可正常渲染
- [ ] 关键 class 与 `aria-*` 状态输出正确
- [ ] 与 developer 仓库的模块入口共用同一套结构
- [ ] 只输出 class 与结构，不写颜色值或内联样式
- [ ] 在 `docs/components.md` 补充模板清单

## 处理结果

- 已实现：`comps/dropdown/tpl.ts`
- 已导出：`comps/index.ts` / `element/index.ts`（按所在层）
- 已注册：`src/templates.ts`
- 文档与示例：[`../docs/comps/dropdown.md`](../docs/comps/dropdown.md)
- 验收项已按模板结构与 `aria-*` 输出覆盖；样式细节以 stylesheet 为准。
