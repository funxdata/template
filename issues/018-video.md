# #18 [组件] video 模板结构缺失

- 状态：已处理（2026-12-09）
- 作者：@dowell2020
- 创建：2026-12-08
- 标签：无
- 线上：<https://github.com/funxdata/template/issues/18>

## 原始描述

### 背景

样式库已有对应样式，`@funxdata/template` 缺少模板，developer 页面无法按模块调试，业务侧需要手写结构。

### 样式源

`styles/components/video.scss`

### 关键 class

`vg-video`、`video-js`、`vjs-*`

### 参考实现

- - Bootstrap：`.ratio` / `.ratio-16x9` 包裹 `<video>`；<https://getbootstrap.com/docs/5.3/helpers/ratio/>

### 建议模板

`tpl_video`

### 备注

兼容 video.js 的 class，模板负责容器与播放按钮结构；提供字幕 `<track>`。

### 验收

- [ ] 单独加载对应 scss 后模板可正常渲染
- [ ] 关键 class 与 `aria-*` 状态输出正确
- [ ] 与 developer 仓库的模块入口共用同一套结构

## 线上讨论

线上暂无评论（同步于 2026-12-09）。

## 位置

`element/video/index.ts`，导出 `tpl_video`；在 `comps/index.ts` 与 `src/templates.ts` 注册。

## 现状

没有 video 模板；`vg-video`、`video-js`、`vjs-*` 未在任何模板中使用。

## 影响

业务侧需要手写宽高比容器、字幕轨道与 video.js 兼容 class；developer 页面无法单独调试。

## 建议

输出 `vg-video` 容器 + 宽高比包裹 + `<video class="video-js" controls>`；接收 `src`、`poster`、`tracks`（含 `kind="captions"` 的 `<track>`）与 `label`；播放按钮/控制条结构兼容 video.js，但不引入 video.js 依赖；无 video.js 时原生 controls 也应可用。

## 验收标准

- [ ] 字幕 `<track>` 正确输出
- [ ] 无 video.js 时原生 controls 可用
- [ ] 单独加载对应 scss 后模板可正常渲染
- [ ] 关键 class 与 `aria-*` 状态输出正确
- [ ] 与 developer 仓库的模块入口共用同一套结构
- [ ] 只输出 class 与结构，不写颜色值或内联样式
- [ ] 在 `docs/components.md` 补充模板清单

## 处理结果

- 已实现：`element/video/index.ts`
- 已导出：`comps/index.ts` / `element/index.ts`（按所在层）
- 已注册：`src/templates.ts`
- 文档与示例：[`../docs/ele/video.md`](../docs/ele/video.md)
- 验收项已按模板结构与 `aria-*` 输出覆盖；样式细节以 stylesheet 为准。
