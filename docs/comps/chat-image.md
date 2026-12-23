# chat-image 图片

`comps/chat/message/image.ts` 提供 `tpl_chat_image` 与 `tpl_chat_images`：
对话内图片展示，支持说明文字、多图网格与预览触发。

## 数据

`ChatImage`：

| 字段 | 说明 |
| --- | --- |
| `src` | 图片地址 |
| `alt` | 替代文本 |
| `title` | 图片标题 |
| `caption` | 补充说明 |

`tpl_chat_images` 接收 `{ images: ChatImage[] }`：单张时退化为 `tpl_chat_image`，
两张及以上渲染为 `.tpl-chat-images` 网格，每张图片仍是 `tpl_chat_image`。

## 效果

```html
<figure class="tpl-chat-image" data-chat-image>
  <button class="tpl-chat-image-trigger" type="button"
          data-chat-action="preview-image"
          aria-label="预览图片：封面">
    <img class="tpl-chat-image-img" src="/cover.png" alt="封面" loading="lazy" decoding="async">
  </button>
  <figcaption class="tpl-chat-image-caption">
    <span class="tpl-chat-image-title">封面</span>
    <span class="tpl-chat-image-desc">首屏视觉稿</span>
  </figcaption>
</figure>
```

## 说明

- 图片触发按钮输出 `data-chat-action="preview-image"`，由业务打开 `tpl_image_preview` 或自定义预览层；
- 消息气泡内图片使用 `.tpl-chat-image-*` 控制圆角与最大高度，多图网格裁切为方形缩略图；
- 附件卡片 `kind: "image"` 且带 `url` 时渲染为 `.tpl-chat-attachment-thumb` 缩略图。
