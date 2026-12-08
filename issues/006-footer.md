# #6 [组件] footer 模板结构缺失

- 状态：已处理（2026-12-09）
- 作者：@dowell2020
- 创建：2026-12-08
- 标签：无
- 线上：<https://github.com/funxdata/template/issues/6>

## 原始描述

### 背景

样式库已有对应样式，`@funxdata/template` 缺少模板，developer 页面无法按模块调试，业务侧需要手写结构。

### 样式源

`styles/components/footer.scss`

### 关键 class

`vg-footer`

### 参考实现

- - Pico：`<footer>` 作为 landmark，与 `header/main` 同层级；<https://picocss.com/docs/landmarks-section>
- - Bootstrap：navbar 的 fixed-bottom 用法可作参考；<https://getbootstrap.com/docs/5.3/components/navbar/>

### 建议模板

`tpl_footer`

### 备注

与 `tpl_page_header` 配套，属于页面骨架的一部分；当前 `footer.scss` 规则被注释，模板可先只约定结构。

### 验收

- [ ] 单独加载对应 scss 后模板可正常渲染
- [ ] 关键 class 与 `aria-*` 状态输出正确
- [ ] 与 developer 仓库的模块入口共用同一套结构

## 线上讨论

线上暂无评论（同步于 2026-12-09）。

## 位置

`comps/footer/tpl.ts`，导出 `tpl_footer`；在 `comps/index.ts` 与 `src/templates.ts` 注册。

## 现状

没有 footer 模板；`tpl_page_header` 只覆盖页头，各页面模板自行收尾，没有统一页脚。issue 备注说明 `footer.scss` 的规则目前被注释。

## 影响

页面骨架缺少页脚语义与统一结构，业务侧需要手写；样式恢复后也无法直接验证。

## 建议

先约定 `<footer class="vg-footer">` 的结构，接收 `text` / `links` / 插槽；与 `tpl_page_header` 使用同一套页面数据命名。样式缺失或规则被注释的问题转到 `funxdata/stylesheet`，不在本库补 CSS。

## 验收标准

- [ ] 无样式时结构仍可正常降级
- [ ] `footer.scss` 恢复后无需改动模板
- [ ] 单独加载对应 scss 后模板可正常渲染
- [ ] 关键 class 与 `aria-*` 状态输出正确
- [ ] 与 developer 仓库的模块入口共用同一套结构
- [ ] 只输出 class 与结构，不写颜色值或内联样式
- [ ] 在 `docs/components.md` 补充模板清单

## 处理结果

- 已实现：`comps/footer/tpl.ts`
- 已导出：`comps/index.ts` / `element/index.ts`（按所在层）
- 已注册：`src/templates.ts`
- 文档与示例：[`../docs/comps/footer.md`](../docs/comps/footer.md)
- 验收项已按模板结构与 `aria-*` 输出覆盖；样式细节以 stylesheet 为准。
