# chat-suggestions 快捷建议

`comps/chat/composer/suggestions.ts` 提供 `tpl_chat_suggestions`：欢迎页或输入区的建议问题。

## 数据

| 字段 | 说明 |
| --- | --- |
| `title` | 建议标题 |
| `prompt` | 点击后填入的提示词 |
| `icon` | 图标类 |

## 效果

```html
<div class="tpl-chat-suggestions flex flex-wrap gap-2">
  <button class="vg-btn btn-size-sm" type="button" data-chat-action="suggestion" data-chat-suggestion="总结这周的工作">总结这周的工作</button>
  <button class="vg-btn btn-size-sm" type="button" data-chat-action="suggestion" data-chat-suggestion="设计一个列表页">设计一个列表页</button>
  <button class="vg-btn btn-size-sm" type="button" data-chat-action="suggestion" data-chat-suggestion="解释这段代码">解释这段代码</button>
</div>
```

点击代码块上方的「预览」按钮查看快捷建议；点击建议会填入输入框并聚焦。
