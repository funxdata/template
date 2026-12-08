# #19 [组件] icon 模板结构缺失

- 状态：已处理（2026-12-09）
- 作者：@dowell2020
- 创建：2026-12-08
- 标签：无
- 线上：<https://github.com/funxdata/template/issues/19>

## 原始描述

### 背景

样式库已有对应样式，`@funxdata/template` 缺少模板，developer 页面无法按模块调试，业务侧需要手写结构。

### 样式源

`styles/element/icon.scss`

### 关键 class

`i[class*="ic-"]`（图标字体由外部包提供）

### 参考实现

- - Bootstrap Icons：`<i class="bi bi-xxx">` 的命名与尺寸约定；<https://icons.getbootstrap.com/>

### 建议模板

`tpl_icon`

### 备注

只需输出 `<i class="vg-icon ic-xxx">`，图标名通过参数传入；装饰图标加 `aria-hidden="true"`。

### 验收

- [ ] 单独加载对应 scss 后模板可正常渲染
- [ ] 关键 class 与 `aria-*` 状态输出正确
- [ ] 与 developer 仓库的模块入口共用同一套结构

## 线上讨论

线上暂无评论（同步于 2026-12-09）。

## 位置

`element/icon/index.ts`，导出 `tpl_icon`；在 `element/index.ts` 与 `src/templates.ts` 注册。

## 现状

没有 icon 元素模板；各模板直接内联 `<i class="vg-icon ic-*">`（如 `selecttpl`、`tpl_app_aside`），命名与 `aria-hidden` 的处理不统一。

## 影响

业务侧重复手写图标结构，装饰图标漏写 `aria-hidden` 会影响读屏；图标名与尺寸约定无法统一验证。

## 建议

接收 `name`、`size?`、`label?`；输出 `<i class="vg-icon ic-<name> <size?>">`；装饰图标默认 `aria-hidden="true"`，传入 `label` 时改为 `role="img"` + `aria-label`；图标字体由外部包提供，模板不引入资源。

## 验收标准

- [ ] `ic-*` 命名正确
- [ ] 装饰图标与语义图标的 `aria-*` 二选一正确
- [ ] 单独加载对应 scss 后模板可正常渲染
- [ ] 关键 class 与 `aria-*` 状态输出正确
- [ ] 与 developer 仓库的模块入口共用同一套结构
- [ ] 只输出 class 与结构，不写颜色值或内联样式
- [ ] 在 `docs/components.md` 补充模板清单

## 处理结果

- 已实现：`element/icon/index.ts`
- 已导出：`comps/index.ts` / `element/index.ts`（按所在层）
- 已注册：`src/templates.ts`
- 文档与示例：[`../docs/ele/icon.md`](../docs/ele/icon.md)
- 验收项已按模板结构与 `aria-*` 输出覆盖；样式细节以 stylesheet 为准。
