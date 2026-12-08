# #9 [组件] label 模板结构缺失

- 状态：已处理（2026-12-09）
- 作者：@dowell2020
- 创建：2026-12-08
- 标签：无
- 线上：<https://github.com/funxdata/template/issues/9>

## 原始描述

### 背景

样式库已有对应样式，`@funxdata/template` 缺少模板，developer 页面无法按模块调试，业务侧需要手写结构。

### 样式源

`styles/components/label.scss`

### 关键 class

`vg-label`、`vg-label-strong`、`on-strong`

### 参考实现

- - Pico：表单原生 `<label>` 关联；<https://picocss.com/docs/forms>
- - Bootstrap：`.form-label` / `.form-text`；<https://getbootstrap.com/docs/5.3/forms/overview/>

### 建议模板

`tpl_label`

### 备注

`strong` 形态可作为参数；标签必须通过 `for` 关联输入框。

### 验收

- [ ] 单独加载对应 scss 后模板可正常渲染
- [ ] 关键 class 与 `aria-*` 状态输出正确
- [ ] 与 developer 仓库的模块入口共用同一套结构

## 线上讨论

线上暂无评论（同步于 2026-12-09）。

## 位置

`element/label/index.ts`，导出 `tpl_label`；在 `element/index.ts` 与 `src/templates.ts` 注册。

## 现状

没有 label 元素模板；`tpl_input`、`tpl_form_row` 等直接内联 `<label>`，`for` 关联与 `vg-label-*` class 不统一。

## 影响

业务侧手写表单时容易漏掉 `for` 关联，`strong` 形态无法复用；表单组件的标签结构无法单独调试。

## 建议

放在 element 层，接收 `for`、`text`、`strong?`、`required?`；`strong` 映射 `vg-label-strong on-strong`；`for` 应作为必填参数，调用方负责与输入框 id 一致；`required` 输出 `aria-required="true"`。被 form 模板 include 前需要先注册。

## 验收标准

- [ ] `for` 与目标 input 的 id 一致
- [ ] `strong` 形态的 class 输出正确
- [ ] 单独加载对应 scss 后模板可正常渲染
- [ ] 关键 class 与 `aria-*` 状态输出正确
- [ ] 与 developer 仓库的模块入口共用同一套结构
- [ ] 只输出 class 与结构，不写颜色值或内联样式
- [ ] 在 `docs/components.md` 补充模板清单

## 处理结果

- 已实现：`element/label/index.ts`
- 已导出：`comps/index.ts` / `element/index.ts`（按所在层）
- 已注册：`src/templates.ts`
- 文档与示例：[`../docs/ele/label.md`](../docs/ele/label.md)
- 验收项已按模板结构与 `aria-*` 输出覆盖；样式细节以 stylesheet 为准。
