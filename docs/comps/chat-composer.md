# chat-composer 输入区

`comps/chat/composer/index.ts` 提供 `tpl_chat_composer`：附件、输入框、模型选择、语音、发送/停止。

## 子模块

- [`chat-model-selector.md`](./chat-model-selector.md)：模型选择
- [`chat-suggestions.md`](./chat-suggestions.md)：快捷建议
- [`chat-input.md`](./chat-input.md)：基础聊天输入模板

## 数据

| 字段 | 说明 |
| --- | --- |
| `placeholder` | 占位文字，默认「输入消息…」 |
| `value` | 初始内容 |
| `rows` | 输入框初始行数，默认 2 |
| `maxlength` | 最大字符数，默认 4000 |
| `maxHeight` | 自动增高的最大像素，默认 220，超出后内部滚动 |
| `enterSend` | `Enter` 是否发送；`false` 时 `Enter` 换行、`Ctrl/Cmd+Enter` 发送，默认 `true` |
| `streaming` | 生成中：按钮显示「停止」 |
| `attachments` | 附件数组，交给 `tpl_chat_attachment` 渲染 |
| `model` | 模型选择数据，交给 `tpl_chat_model_selector` 渲染 |

## 效果

```html
<div class="tpl-chat-composer p-3 border rounded-lg" data-chat-composer>
  <div class="flex flex-col gap-2 p-3 border rounded-xl">
    <div class="flex flex-wrap gap-2" data-chat-attachments>
      <span class="tpl-chat-attachment flex items-center gap-2 p-2 border rounded-lg" data-attachment>
        <i class="vg-icon icon-file-info" aria-hidden="true"></i><span class="text-sm">spec.pdf</span>
        <button class="vg-btn btn-icons btn-size-sm" type="button" data-chat-action="remove-attachment" aria-label="移除附件 spec.pdf"><i class="vg-icon icon-close" aria-hidden="true"></i></button>
      </span>
    </div>
    <textarea class="vg-textarea-value" rows="2" aria-label="输入消息"
              maxlength="4000" data-chat-input data-chat-enter="send" data-chat-max-height="220"
              placeholder="输入消息…"></textarea>
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-2">
        <button class="vg-btn btn-icons btn-size-sm" type="button" data-chat-action="attach" aria-label="添加附件"><i class="vg-icon icon-paperclip" aria-hidden="true"></i></button>
        <div class="vg-dropdowns-modules">
          <div class="vg-dropdowns-title">
            <button class="vg-btn btn-size-sm" type="button"><span>Fable 5.1</span><i class="vg-icon icon-down" aria-hidden="true"></i></button>
          </div>
          <ul class="vg-dropdowns-content hide">
            <li class="vg-dropdowns-li" data-model="fable-51"><span>Fable 5.1</span></li>
            <li class="vg-dropdowns-li" data-model="fable-50"><span>Fable 5.0</span></li>
          </ul>
        </div>
        <button class="vg-btn btn-icons btn-size-sm" type="button" data-chat-action="voice" aria-label="语音输入"><i class="vg-icon icon-microphone" aria-hidden="true"></i></button>
      </div>
      <button class="vg-btn btn-type-brand btn-size-sm" type="button" aria-label="发送消息" data-chat-action="send">发送</button>
    </div>
  </div>
</div>
```

## 交互

- **自动增高**：输入、换行、粘贴、输入法组合结束后重新量高度，默认最高 `220px`，
  超过后在输入框内部滚动；发送或 `Esc` 清空后回到初始高度。
- **发送**：`Enter` 发送、`Shift+Enter` 换行；`enterSend: false` 时改为 `Enter` 换行、
  `Ctrl/Cmd+Enter` 发送；空内容时发送按钮禁用。
- **清空**：`Esc` 清空输入并复原高度，焦点保留在输入框。
- **生成中**：发送按钮变「停止」，可中断并移除加载项；发送与停止后焦点都回到输入框。
- **附件**：附件按钮追加示例附件，右侧 × 移除；模型下拉选择后回填按钮名称。
