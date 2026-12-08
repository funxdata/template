# #10 [组件] main 模板结构缺失

- 状态：已处理（2026-12-09）
- 作者：@dowell2020
- 创建：2026-12-08
- 标签：无
- 线上：<https://github.com/funxdata/template/issues/10>

## 原始描述

### 背景

样式库已有对应样式，`@funxdata/template` 缺少模板，developer 页面无法按模块调试，业务侧需要手写结构。

### 样式源

`styles/components/main.scss`

### 关键 class

`vg-main-doc`、`vg-mains`

### 参考实现

- - Pico：`<main>` landmark + `container`；<https://picocss.com/docs/landmarks-section>
- - Bootstrap：`.container` / `.container-fluid`；<https://getbootstrap.com/docs/5.3/layout/containers/>

### 建议模板

`tpl_main`

### 备注

页面骨架容器，和 header/footer 一起使用；滚动只保留一层。

### 验收

- [ ] 单独加载对应 scss 后模板可正常渲染
- [ ] 关键 class 与 `aria-*` 状态输出正确
- [ ] 与 developer 仓库的模块入口共用同一套结构

## 线上讨论

线上暂无评论（同步于 2026-12-09）。

## 位置

`comps/main/tpl.ts`，导出 `tpl_main`；在 `comps/index.ts` 与 `src/templates.ts` 注册。

## 现状

没有 main 模板；`tpl_shell` 负责三栏壳，页面模板各自写 `<main>` 或容器，没有统一的 `vg-main-doc` / `vg-mains`。

## 影响

页面骨架缺少统一主内容区，滚动层级容易叠加；header/footer 无法与主内容区按同一套结构组合。

## 建议

输出 `<main class="vg-main-doc">`，内部 `.vg-mains` 作为内容容器；接收 `body` / `children` 插槽与 `fluid` 参数；明确只保留一层滚动，并在文档中说明与 `tpl_shell` main 区的关系，避免重复嵌套。

## 验收标准

- [ ] 与 `tpl_shell` 组合时不产生嵌套滚动
- [ ] 页面中只出现一个 main landmark
- [ ] 单独加载对应 scss 后模板可正常渲染
- [ ] 关键 class 与 `aria-*` 状态输出正确
- [ ] 与 developer 仓库的模块入口共用同一套结构
- [ ] 只输出 class 与结构，不写颜色值或内联样式
- [ ] 在 `docs/components.md` 补充模板清单

## 处理结果

- 已实现：`comps/main/tpl.ts`
- 已导出：`comps/index.ts` / `element/index.ts`（按所在层）
- 已注册：`src/templates.ts`
- 文档与示例：[`../docs/comps/main.md`](../docs/comps/main.md)
- 验收项已按模板结构与 `aria-*` 输出覆盖；样式细节以 stylesheet 为准。
