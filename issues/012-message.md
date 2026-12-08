# #12 [组件] message 模板结构缺失

- 状态：已处理（2026-12-09）
- 作者：@dowell2020
- 创建：2026-12-08
- 标签：无
- 线上：<https://github.com/funxdata/template/issues/12>

## 原始描述

### 背景

样式库已有对应样式，`@funxdata/template` 缺少模板，developer 页面无法按模块调试，业务侧需要手写结构。

### 样式源

`styles/components/message.scss`

### 关键 class

`vg-message`、`message-success`、`message-warn`、`message-error`、`message-info`、`message-size-lg`

### 参考实现

- - Bootstrap：`.alert` / `.alert-success` / `.alert-warning` / `.alert-danger` / `.alert-info`，带 `role="alert"`；<https://getbootstrap.com/docs/5.3/components/alerts/>
- - Bootstrap Toast：`.toast` + `.toast-header` + `.toast-body`；<https://getbootstrap.com/docs/5.3/components/toasts/>

### 建议模板

`tpl_message`

### 备注

template 已导出 `message` 模块，需要确认是否可复用，否则新增 `tpl_message`；语义色与 `message-*` 一一对应。

### 验收

- [ ] 单独加载对应 scss 后模板可正常渲染
- [ ] 关键 class 与 `aria-*` 状态输出正确
- [ ] 与 developer 仓库的模块入口共用同一套结构

## 线上讨论

线上暂无评论（同步于 2026-12-09）。

## 位置

`comps/message/tpl.ts`，导出 `tpl_message`；由 `comps/message/index.ts` 与 `comps/index.ts` 导出，并在 `src/templates.ts` 注册。

## 现状

`comps/message/index.ts` 只有行为函数 `message.success/error/info`，通过 `document.createElement` 拼接 `vg-message message-*`，没有可渲染模板；`message` 只支持 success/error/info，没有 warn 与 `message-size-lg`；`docs/components.md` 也未列出 `tpl_message`。

## 影响

行为层与模板层没有共用结构，语义色和尺寸容易漂移；developer 页面无法静态渲染提示条，业务侧也无法复用同一套结构。

## 建议

新增 `tpl_message`，输出 `vg-message message-<type> [message-size-lg]`，设置 `role="alert"`，支持 `text` 与内容插槽；类型覆盖 success/warn/error/info。让 `message.*` 复用模板字符串（或至少锁定同一 class 契约），避免两套结构漂移；若补充 `warn` 方法，行为层同步更新。

## 验收标准

- [ ] 四种语义色与 `message-size-lg` 的映射正确
- [ ] `message` 行为的 class 与 `tpl_message` 一致
- [ ] 提示条输出 `role="alert"`
- [ ] 单独加载对应 scss 后模板可正常渲染
- [ ] 关键 class 与 `aria-*` 状态输出正确
- [ ] 与 developer 仓库的模块入口共用同一套结构
- [ ] 只输出 class 与结构，不写颜色值或内联样式
- [ ] 在 `docs/components.md` 补充模板清单

## 处理结果

- 已实现：`comps/message/tpl.ts`
- 已导出：`comps/index.ts` / `element/index.ts`（按所在层）
- 已注册：`src/templates.ts`
- 文档与示例：[`../docs/comps/message.md`](../docs/comps/message.md)
- 验收项已按模板结构与 `aria-*` 输出覆盖；样式细节以 stylesheet 为准。
