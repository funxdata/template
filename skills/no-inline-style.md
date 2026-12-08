# 规范：模板只输出 class，不写内联样式

- 状态：生效中（2026-12-09）
- 适用范围：`element/**`、`comps/**`、`template/**`

## 规则

1. 模板只输出结构、class 与 `data-*`，不写 `style` 属性、颜色值、间距值或媒体查询。
2. 样式统一由 [`funxdata/stylesheet`](https://github.com/funxdata/stylesheet) 提供；
   需要新 class、token、间距或响应式支持时，到 stylesheet 仓库提 issue/PR。
3. class 契约以 [`docs/guide/style-binding.md`](../docs/guide/style-binding.md) 为准；
   新增或调整 `tpl-*` 时同步该文件。
4. 图标使用 `vg-icon icon-*`，图标字体由独立的 `icons` 包提供。

## 反例

```ts
export const tpl_block = `<div style="color:#1D4ED8;padding:12px">内容</div>`;
```

## 正例

```ts
export const tpl_block = `<div class="vg-card">内容</div>`;
```
