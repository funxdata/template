# #20 [组件] images 模板结构缺失

- 状态：已处理（2026-12-09）
- 作者：@dowell2020
- 创建：2026-12-08
- 标签：无
- 线上：<https://github.com/funxdata/template/issues/20>

## 原始描述

### 背景

样式库已有对应样式，`@funxdata/template` 缺少模板，developer 页面无法按模块调试，业务侧需要手写结构。

### 样式源

`styles/element/images.scss`

### 关键 class

`vg-image-preview`、`vg-pdf`、`reduce`、`increase`、`text-item`

### 参考实现

- - Bootstrap：`.modal` + `.modal-dialog-centered` 的图片预览结构；<https://getbootstrap.com/docs/5.3/components/modal/>
- - Bootstrap figures：`<figure>` / `<figcaption>`；<https://getbootstrap.com/docs/5.3/content/figures/>

### 建议模板

`tpl_image_preview`

### 备注

包含缩放/切换按钮与信息侧栏，侧栏文本可通过参数传入；预览层需要 `role="dialog"` 与 `Esc` 关闭。

### 验收

- [ ] 单独加载对应 scss 后模板可正常渲染
- [ ] 关键 class 与 `aria-*` 状态输出正确
- [ ] 与 developer 仓库的模块入口共用同一套结构

## 线上讨论

线上暂无评论（同步于 2026-12-09）。

## 位置

`element/images/index.ts`，导出 `tpl_image_preview`；在 `element/index.ts` 与 `src/templates.ts` 注册。

## 现状

`element/images/` 目录为空；`src/imgpreview.ts` 只是演示脚本，且 `DialogPreview(img)` 调用被注释，没有可用的预览模板；`comps/dialog` 的 `DialogPreview` 也没有对应的模板结构。

## 影响

业务侧需要手写图片预览层、缩放按钮与信息侧栏；`role="dialog"`、`Esc` 关闭与焦点管理容易遗漏；developer 页面无法单独调试。

## 建议

输出 `vg-image-preview` 预览层，根节点设置 `role="dialog"` 与 `aria-modal="true"`；包含 `vg-pdf` 分支、`reduce` / `increase` 缩放按钮、`text-item` 信息侧栏；接收 `images`、`index`、`sidebar`、`pdf?`；`Esc` 关闭与焦点管理由行为层绑定，模板提供 `data-*` 钩子；缩略图列表如需要单独模板，不要塞进预览层。

## 验收标准

- [ ] `role` / `aria-modal` 输出正确
- [ ] 缩放与切换按钮可聚焦
- [ ] 信息侧栏文本可通过参数传入
- [ ] 单独加载对应 scss 后模板可正常渲染
- [ ] 关键 class 与 `aria-*` 状态输出正确
- [ ] 与 developer 仓库的模块入口共用同一套结构
- [ ] 只输出 class 与结构，不写颜色值或内联样式
- [ ] 在 `docs/components.md` 补充模板清单

## 处理结果

- 已实现：`element/images/index.ts`
- 已导出：`comps/index.ts` / `element/index.ts`（按所在层）
- 已注册：`src/templates.ts`
- 文档与示例：[`../docs/ele/images.md`](../docs/ele/images.md)
- 验收项已按模板结构与 `aria-*` 输出覆盖；样式细节以 stylesheet 为准。
