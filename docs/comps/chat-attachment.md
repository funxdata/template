# chat-attachment 附件

`comps/chat/message/attachment.ts` 提供 `tpl_chat_attachment`：图片、文档、音频、文件附件卡片。

## 数据

| 字段 | 说明 |
| --- | --- |
| `name` | 文件名 |
| `size` | 文件大小 |
| `kind` | `image` / `document` / `audio` / `file` |
| `url` | 附件地址 |

## 效果

```html
<div class="flex flex-col gap-2">
  <div class="tpl-chat-attachment flex items-center gap-2 p-2 border rounded-lg"><i class="vg-icon icon-file-info"></i><div class="flex flex-col"><span class="text-sm">migration-0.14.pdf</span><span class="font-size-12 text-muted-foreground">1.2 MB</span></div></div>
  <div class="tpl-chat-attachment flex items-center gap-2 p-2 border rounded-lg"><i class="vg-icon icon-image"></i><div class="flex flex-col"><span class="text-sm">composer-regression.png</span><span class="font-size-12 text-muted-foreground">412 KB</span></div></div>
</div>
```

点击代码块上方的「预览」按钮查看附件卡片。
