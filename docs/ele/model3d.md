# model3d 3D 容器

`element/model3d/index.ts` 提供 `tpl_model3d`：只负责外层结构与加载/降级占位，
不引入 three.js 等运行时。

## 用法

```ts
import { tpl_model3d } from "@funxdata/template/uiele";

const html = tpl.renderString(tpl_model3d, {
  src: "/models/product.glb",
  poster: "/models/poster.jpg",
  loading: true,
  fallback: "当前浏览器不支持 3D 预览",
  label: "产品模型",
});
```

## 参数

| 字段 | 说明 |
| --- | --- |
| `src` | 模型地址，交给业务脚本加载 |
| `poster` | 加载前占位图 |
| `loading` | 显示加载态 |
| `fallback` | 降级文案 |
| `label` | 可访问名称 |

模型渲染由业务脚本挂载到 `.vg-model3d` 内。

## 效果

```html
<div class="vg-model3d" aria-label="产品模型">
  <div class="vg-model3d-loading">
    <i class="vg-icon icon-loading icon-spin" aria-hidden="true"></i>
    <span>加载中…</span>
  </div>
  <div class="vg-model3d-fallback">当前浏览器不支持 3D 预览</div>
</div>
```
