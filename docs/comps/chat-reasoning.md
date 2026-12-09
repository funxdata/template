# chat-reasoning 推理过程

`comps/chat/message/reasoning.ts` 提供 `tpl_chat_reasoning`：可折叠的思考过程与耗时。

## 数据

| 字段 | 说明 |
| --- | --- |
| `title` | 标题，默认「思考过程」 |
| `content` | 推理内容 HTML |
| `duration` | 耗时 |
| `open` | 默认展开 |

## 效果

```html
<details class="tpl-chat-reasoning p-2 border rounded-lg" open>
  <summary class="flex items-center gap-2 text-sm text-muted-foreground">
    <i class="vg-icon icon-tip"></i><span>思考过程</span><span>(2s)</span>
  </summary>
  <p class="text-sm mt-2">先确认线程、消息、输入区三层，再决定工具卡片放在消息片段中。</p>
</details>
```

点击代码块上方的「预览」按钮查看推理过程；`details` 可展开/收起。
