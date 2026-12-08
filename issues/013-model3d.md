# #13 [组件] model3d 模板结构缺失

- 状态：已处理（2026-12-09）
- 作者：@dowell2020
- 创建：2026-12-08
- 标签：无
- 线上：<https://github.com/funxdata/template/issues/13>

## 原始描述

### 背景

样式库已有对应样式，`@funxdata/template` 缺少模板，developer 页面无法按模块调试，业务侧需要手写结构。

### 样式源

`styles/components/model3d.scss`

### 关键 class

`vg-model3d`

### 参考实现

- - Bootstrap：`.ratio` 固定比例容器；<https://getbootstrap.com/docs/5.3/helpers/ratio/>

### 建议模板

`tpl_model3d`

### 备注

容器型组件，模板只负责外层结构与加载态；需要固定宽高比与降级占位。

### 验收

- [ ] 单独加载对应 scss 后模板可正常渲染
- [ ] 关键 class 与 `aria-*` 状态输出正确
- [ ] 与 developer 仓库的模块入口共用同一套结构

## 线上讨论

线上暂无评论（同步于 2026-12-09）。

## 位置

`element/model3d/index.ts`，导出 `tpl_model3d`；在 `comps/index.ts` 与 `src/templates.ts` 注册。

## 现状

没有 model3d 模板；仓库只有 `src/imgpreview.ts` 等演示脚本，没有 3D 容器结构。

## 影响

业务侧需要手写固定宽高比容器与加载/降级占位，3D 内容加载前容易导致布局塌陷；developer 页面无法单独调试该模块。

## 建议

作为容器型组件，输出 `vg-model3d` + 固定宽高比容器 + 加载态/降级占位；接收 `src?`、`poster?`、`loading?`、`fallback?`；不引入 three.js 等运行时依赖，挂载与渲染交给业务脚本；占位文案可配置。

## 验收标准

- [ ] 无内容时宽高比容器不塌陷
- [ ] 加载态与降级占位可切换
- [ ] 单独加载对应 scss 后模板可正常渲染
- [ ] 关键 class 与 `aria-*` 状态输出正确
- [ ] 与 developer 仓库的模块入口共用同一套结构
- [ ] 只输出 class 与结构，不写颜色值或内联样式
- [ ] 在 `docs/components.md` 补充模板清单

## 处理结果

- 已实现：`element/model3d/index.ts`
- 已导出：`comps/index.ts` / `element/index.ts`（按所在层）
- 已注册：`src/templates.ts`
- 文档与示例：[`../docs/ele/model3d.md`](../docs/ele/model3d.md)
- 验收项已按模板结构与 `aria-*` 输出覆盖；样式细节以 stylesheet 为准。
