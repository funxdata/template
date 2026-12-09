# chat-welcome 欢迎页

`comps/chat/thread/welcome.ts` 提供 `tpl_chat_welcome`：空对话欢迎语、说明与快捷建议。

## 数据

| 字段 | 说明 |
| --- | --- |
| `title` | 欢迎标题 |
| `description` | 说明 |
| `icon` | 图标类 |
| `suggestions` | `ChatSuggestion[]` |

## 效果

```html
<div class="tpl-chat-welcome flex flex-col items-center gap-2 p-4 text-center">
  <i class="vg-icon icon-tip font-size-24"></i>
  <p class="font-medium">开始新的对话</p>
  <p class="text-sm text-muted-foreground">描述你的目标，助手会拆解并调用工具。</p>
  <div class="flex flex-wrap gap-2">
    <button class="vg-btn btn-size-sm">总结这周的工作</button>
    <button class="vg-btn btn-size-sm">设计一个列表页</button>
  </div>
</div>
```

点击代码块上方的「预览」按钮查看欢迎页。
