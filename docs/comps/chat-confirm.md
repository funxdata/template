# chat-confirm 对话内确认

`comps/chat/message/confirm.ts` 提供 `tpl_chat_confirm`：在消息流内展示权限申请或
危险操作确认卡片，替代占用整屏的全局确认弹框。

## 数据

`ChatConfirm`：

| 字段 | 说明 |
| --- | --- |
| `id` | 确认项标识，输出到 `data-confirm-id` |
| `title` | 标题，默认「需要你的确认」 |
| `description` | 说明文案 |
| `detail` / `detailLabel` | 补充内容（命令、路径、参数等）及标题 |
| `icon` | 图标，默认 `icon-tip` |
| `confirmText` / `cancelText` | 确认 / 取消按钮文案 |
| `danger` | 危险操作，确认按钮使用 `btn-type-error`，图标用错误色 |
| `status` | `pending`（默认）/ `approved` / `denied` |
| `approvedText` / `deniedText` | 已处理后的结果文案 |

## 交互

| 属性 | 说明 |
| --- | --- |
| `data-chat-confirm` | 确认卡片根节点 |
| `data-confirm-id` | 确认项标识 |
| `data-status` | `pending` / `approved` / `denied` |
| `data-danger="true"` | 危险操作样式 |
| `data-chat-action="confirm-approve"` | 允许 / 确认按钮 |
| `data-chat-action="confirm-deny"` | 取消 / 拒绝按钮 |

处理完成后把卡片重新渲染为 `status: "approved"` 或 `"denied"`，模板会隐藏按钮并展示结果文案。

## 效果

```html
<div class="tpl-chat-confirm" data-chat-confirm data-status="pending" role="group" aria-label="允许执行命令">
  <div class="tpl-chat-confirm-head">
    <i class="vg-icon icon-tip tpl-chat-confirm-icon" aria-hidden="true"></i>
    <div class="tpl-chat-confirm-text">
      <p class="tpl-chat-confirm-title">允许执行命令</p>
      <p class="tpl-chat-confirm-desc">助手需要在项目目录执行构建命令。</p>
    </div>
  </div>
  <div class="tpl-chat-confirm-detail">
    <span class="tpl-chat-confirm-detail-label">将要执行的命令</span>
    <pre class="tpl-chat-confirm-code"><code>deno task build</code></pre>
  </div>
  <div class="tpl-chat-confirm-actions">
    <button class="vg-btn btn-size-sm" type="button" data-chat-action="confirm-deny">取消</button>
    <button class="vg-btn btn-type-brand btn-size-sm" type="button" data-chat-action="confirm-approve">允许</button>
  </div>
</div>
```
