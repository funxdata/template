# chat-attachment 附件

`comps/chat/message/attachment.ts` 提供 `tpl_chat_attachment`：图片、文档、音频、文件附件卡片。

## 数据

| 字段 | 说明 |
| --- | --- |
| `name` | 文件名 |
| `size` | 文件大小 |
| `kind` | `image` / `document` / `audio` / `video` / `file` |
| `url` | 附件地址；`kind: "image"` 时卡片渲染为缩略图（`.tpl-chat-attachment-thumb`） |

## 效果

```html
<div class="flex flex-col gap-2">
  <div class="tpl-chat-attachment flex items-center gap-2 p-2 border rounded-lg" data-attachment>
    <i class="vg-icon icon-file-info" aria-hidden="true"></i>
    <div class="flex flex-col flex1"><span class="text-sm">migration-0.14.pdf</span><span class="font-size-12 text-muted-foreground">1.2 MB</span></div>
    <button class="vg-btn btn-icons btn-size-sm" type="button" data-chat-action="remove-attachment" aria-label="移除附件 migration-0.14.pdf"><i class="vg-icon icon-close" aria-hidden="true"></i></button>
  </div>
  <div class="tpl-chat-attachment flex items-center gap-2 p-2 border rounded-lg" data-attachment>
    <i class="vg-icon icon-photo" aria-hidden="true"></i>
    <div class="flex flex-col flex1"><span class="text-sm">composer-regression.png</span><span class="font-size-12 text-muted-foreground">412 KB</span></div>
    <button class="vg-btn btn-icons btn-size-sm" type="button" data-chat-action="remove-attachment" aria-label="移除附件 composer-regression.png"><i class="vg-icon icon-close" aria-hidden="true"></i></button>
  </div>
</div>
```

点击代码块上方的「预览」按钮查看附件卡片；输入区里的附件可点右侧 × 移除。
