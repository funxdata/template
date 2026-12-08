# images 图片预览

`element/images/index.ts` 提供 `tpl_image_preview`：`vg-image-preview` 预览层，
支持缩放、切换、PDF 分支与信息侧栏。

## 用法

```ts
import { tpl_image_preview } from "@funxdata/template/uiele";

const html = tpl.renderString(tpl_image_preview, {
  images: [
    { src: "/cover-1.jpg", title: "封面 1", alt: "封面 1" },
    { src: "/cover-2.jpg", title: "封面 2", alt: "封面 2" },
  ],
  index: 0,
  title: "图片预览",
  sidebar: "2026 年度品牌项目主视觉",
});
```

## 参数

| 字段 | 说明 |
| --- | --- |
| `images` | `{ src, alt?, title?, description? }[]` |
| `src` / `alt` / `title` | 单图快捷字段 |
| `sidebar` | 信息侧栏文本 |
| `pdf` | 以 PDF 容器展示 |
| `pdfContent` | PDF 内容 HTML（已消毒） |
| `index` | 当前索引 |

关闭、缩放、切换按钮输出 `data-image-action`，由行为层绑定；预览层使用
`role="dialog"` 与 `aria-modal="true"`。

## 效果

```html
<div class="vg-image-preview" role="dialog" aria-modal="true" aria-label="图片预览">
  <div class="vg-image-preview-close" data-image-action="close" role="button" tabindex="0" aria-label="关闭">×</div>
  <div class="vg-image-preview-img">
    <img src="/cover-1.jpg" alt="封面 1">
  </div>
  <div class="vg-image-preview-btn">
    <span class="reduce" data-image-action="zoom-out" role="button" tabindex="0" aria-label="缩小">−</span>
    <span class="increase" data-image-action="zoom-in" role="button" tabindex="0" aria-label="放大">+</span>
  </div>
  <aside class="vg-image-preview-aside">
    <div class="vg-image-preview-aside-header">图片信息</div>
    <div class="vg-image-preview-aside-body">
      <div class="text-item"><p class="title">说明</p><p class="space">封面 1</p></div>
    </div>
  </aside>
</div>
```

点击代码块上方的「预览」按钮查看效果；本地占位图会自动替换为演示图片，预览打开后可点击关闭、缩放按钮。
