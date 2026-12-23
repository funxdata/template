# chat-message-part 消息片段

`comps/chat/message/part.ts` 提供 `tpl_chat_message_part`：文本、代码、图片、多图、视频、对话内确认、文件、工具、推理、来源。

## 类型

| `type` | 说明 |
| --- | --- |
| `text` | 普通文本 |
| `code` | 代码块 |
| `image` | 单张图片，支持 `title` / `caption` 并带预览触发 |
| `images` | 多图网格，`images: ChatImage[]`，两图及以上并排缩略图 |
| `video` | 对话内嵌视频，`video: ChatVideo` |
| `confirm` | 对话内联权限 / 操作确认卡片，`confirm: ChatConfirm` |
| `file` | 附件 |
| `tool` | 工具调用 |
| `reasoning` | 推理过程 |
| `sources` | 引用来源 |

## 效果

```html
<div class="flex flex-col gap-2 p-3 border rounded-lg">
  <p class="text-sm">可以从线程、消息、输入区三部分设计。</p>
  <pre class="p-2 rounded-lg bg-gray-50 text-sm"><code>const runtime = createRuntime();</code></pre>
  <div class="tpl-chat-attachment flex items-center gap-2 p-2 border rounded-lg"><i class="vg-icon icon-file-info"></i><span class="text-sm">spec.pdf · 1.2 MB</span></div>
</div>
```

图片、多图、视频与确认卡片片段：

```html
<!-- image -->
<figure class="tpl-chat-image" data-chat-image>
  <button class="tpl-chat-image-trigger" type="button" data-chat-action="preview-image" aria-label="预览图片">
    <img class="tpl-chat-image-img" src="/cover.png" alt="封面">
  </button>
  <figcaption class="tpl-chat-image-caption">
    <span class="tpl-chat-image-title">封面</span>
    <span class="tpl-chat-image-desc">首屏视觉稿</span>
  </figcaption>
</figure>

<!-- images -->
<div class="tpl-chat-images" data-chat-images data-count="2">
  <figure class="tpl-chat-image" data-chat-image>...</figure>
  <figure class="tpl-chat-image" data-chat-image>...</figure>
</div>

<!-- video -->
<figure class="tpl-chat-video" data-chat-video>
  <div class="tpl-chat-video-frame">
    <video class="tpl-chat-video-player" controls preload="metadata" playsinline poster="/poster.jpg">
      <source src="/demo.mp4" type="video/mp4">
    </video>
  </div>
  <figcaption class="tpl-chat-video-caption">
    <span class="tpl-chat-video-title">演示视频</span>
  </figcaption>
</figure>

<!-- confirm -->
<div class="tpl-chat-confirm" data-chat-confirm data-status="pending" role="group" aria-label="允许执行命令">
  <div class="tpl-chat-confirm-head">
    <i class="vg-icon icon-tip tpl-chat-confirm-icon" aria-hidden="true"></i>
    <div class="tpl-chat-confirm-text">
      <p class="tpl-chat-confirm-title">允许执行命令</p>
      <p class="tpl-chat-confirm-desc">助手需要访问工作目录</p>
    </div>
  </div>
  <div class="tpl-chat-confirm-detail">
    <span class="tpl-chat-confirm-detail-label">将要执行的命令</span>
    <pre class="tpl-chat-confirm-code"><code>ls -la</code></pre>
  </div>
  <div class="tpl-chat-confirm-actions">
    <button class="vg-btn btn-size-sm" type="button" data-chat-action="confirm-deny">取消</button>
    <button class="vg-btn btn-type-brand btn-size-sm" type="button" data-chat-action="confirm-approve">允许</button>
  </div>
</div>
```

点击代码块上方的「预览」按钮查看消息片段组合。

## 子模块

- [`chat-image.md`](./chat-image.md)：`tpl_chat_image` / `tpl_chat_images`
- [`chat-video.md`](./chat-video.md)：`tpl_chat_video`
- [`chat-confirm.md`](./chat-confirm.md)：`tpl_chat_confirm`
