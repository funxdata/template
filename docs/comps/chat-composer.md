# chat-composer 输入区

`comps/chat/composer/index.ts` 提供 `tpl_chat_composer`：附件、输入框、模型选择、语音、发送/停止。

## 子模块

- [`chat-model-selector.md`](./chat-model-selector.md)：模型选择
- [`chat-suggestions.md`](./chat-suggestions.md)：快捷建议
- [`chat-input.md`](./chat-input.md)：基础聊天输入模板

## 效果

```html
<div class="tpl-chat-composer p-3 border rounded-lg">
  <div class="flex flex-col gap-2 p-3 border rounded-xl">
    <div class="flex flex-wrap gap-2">
      <span class="tpl-chat-attachment flex items-center gap-2 p-2 border rounded-lg"><i class="vg-icon icon-file-info"></i><span class="text-sm">spec.pdf</span></span>
    </div>
    <textarea class="vg-textarea-value" rows="2" placeholder="输入消息…"></textarea>
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-2">
        <button class="vg-btn btn-icons btn-size-sm" aria-label="附件"><i class="vg-icon icon-plus"></i></button>
        <button class="vg-btn btn-size-sm">Fable 5.1 <i class="vg-icon icon-down"></i></button>
        <button class="vg-btn btn-icons btn-size-sm" aria-label="语音"><i class="vg-icon icon-microphone"></i></button>
      </div>
      <button class="vg-btn btn-type-brand btn-size-sm" data-chat-action="send">发送</button>
    </div>
  </div>
</div>
```

点击代码块上方的「预览」按钮查看输入区；发送按钮可切换为停止。
