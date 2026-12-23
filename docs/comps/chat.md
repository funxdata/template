# chat 聊天模块

`comps/chat/` 提供一套可组合的聊天界面结构，参考 Piksel UI 的线程、消息、输入区和工具调用拆分。

## 模块文档

线程：[`chat-thread.md`](./chat-thread.md)、[`chat-thread-header.md`](./chat-thread-header.md)、
[`chat-thread-list.md`](./chat-thread-list.md)、[`chat-thread-list-item.md`](./chat-thread-list-item.md)、
[`chat-welcome.md`](./chat-welcome.md)。

消息：[`chat-message.md`](./chat-message.md)、[`chat-message-part.md`](./chat-message-part.md)、
[`chat-image.md`](./chat-image.md)、[`chat-video.md`](./chat-video.md)、
[`chat-confirm.md`](./chat-confirm.md)、
[`chat-action-bar.md`](./chat-action-bar.md)、[`chat-branch-picker.md`](./chat-branch-picker.md)、
[`chat-attachment.md`](./chat-attachment.md)、[`chat-edit-composer.md`](./chat-edit-composer.md)、
[`chat-error.md`](./chat-error.md)、[`chat-loading.md`](./chat-loading.md)、
[`chat-reasoning.md`](./chat-reasoning.md)、[`chat-tool-call.md`](./chat-tool-call.md)、
[`chat-sources.md`](./chat-sources.md)。

输入：[`chat-composer.md`](./chat-composer.md)、[`chat-model-selector.md`](./chat-model-selector.md)、
[`chat-suggestions.md`](./chat-suggestions.md)、[`chat-input.md`](./chat-input.md)。

索引：[`chat-tools.md`](./chat-tools.md)。

## 模块组成

| 模块 | 模板 | 说明 |
| --- | --- | --- |
| 聊天线程 | `tpl_chat_thread` | 侧栏 + 消息流 + 输入区 |
| 会话列表 | `tpl_chat_thread_list` | 新建、搜索、历史会话 |
| 会话项 | `tpl_chat_thread_list_item` | 标题、时间、未读、选中态 |
| 线程头部 | `tpl_chat_thread_header` | 标题、模型、设置、更多 |
| 欢迎页 | `tpl_chat_welcome` | 空状态与快捷建议 |
| 消息 | `tpl_chat_message` | 用户 / 助手 / 系统消息 |
| 消息片段 | `tpl_chat_message_part` | 文本、代码、图片、多图、视频、对话内确认、文件、工具、推理、来源 |
| 图片 | `tpl_chat_image` / `tpl_chat_images` | 单图、说明文字、多图网格、预览触发 |
| 视频 | `tpl_chat_video` | 16:9 内嵌视频、封面、字幕 |
| 对话内确认 | `tpl_chat_confirm` | 权限申请 / 危险操作内联确认，替代全局大弹框 |
| 操作栏 | `tpl_chat_action_bar` | 复制、重新生成、点赞、点踩、更多 |
| 分支选择 | `tpl_chat_branch_picker` | 多版本回复切换 |
| 附件 | `tpl_chat_attachment` | 图片、文档、音频、视频、文件 |
| 推理 | `tpl_chat_reasoning` | 思维链折叠 |
| 工具调用 | `tpl_chat_tool_call` | 名称、状态、参数、结果、耗时 |
| 引用来源 | `tpl_chat_sources` | 来源标题、链接、摘要 |
| 输入区 | `tpl_chat_composer` | 附件、输入、模型、语音、发送/停止 |
| 模型选择 | `tpl_chat_model_selector` | 模型名称与上下文信息 |
| 快捷建议 | `tpl_chat_suggestions` | 欢迎页的建议问题 |
| 错误 | `tpl_chat_error` | 错误提示与重试 |
| 加载 | `tpl_chat_loading` | 思考中 / 流式状态 |
| 编辑消息 | `tpl_chat_edit_composer` | 编辑用户消息并提示丢弃回复 |

## 对其它模块的需求

- `element/icon`：星标、复制、更多、设置、发送、语音、附件等图标。
- `element/avatar`：用户与助手头像。
- `comps/form` 的 `tpl_field_textarea`：输入区与编辑消息。
- `comps/dropdown` / `tpl_chat_model_selector`：模型选择、更多菜单。
- `comps/tooltip`：操作按钮与工具状态提示。
- `element/loading` / `tpl_chat_loading`：思考中与流式加载。
- `comps/message` / `tpl_message`：系统提示与错误提示。
- `comps/table`：工具结果中的结构化数据展示。
- `comps/dialog`、`comps/drawer`：线程设置、附件预览、确认删除。
- `element/images`：图片附件预览（图片片段的 `data-chat-action="preview-image"` 可打开 `tpl_image_preview`）。

## 用法

```ts
import { chattpl } from "@funxdata/template/uitpl";

const html = await tpl.renderStringAsync(chattpl, {
  threads: [{ id: "t1", title: "设计一个聊天页", time: "2m", active: true }],
  header: { title: "设计一个聊天页", model: { name: "Fable 5.1" } },
  messages: [
    { role: "user", content: "帮我设计聊天页" },
    { role: "assistant", content: "可以拆成线程、消息和输入区。" },
  ],
  composer: { placeholder: "输入消息…" },
});
```

## 效果

```html
<div class="tpl-chat-thread flex bg-background border rounded-lg">
  <aside class="tpl-chat-thread-list flex flex-col gap-2 p-3 border">
    <div class="flex items-center justify-between"><span class="font-medium">对话</span><button class="vg-btn btn-icons btn-size-sm"><i class="vg-icon icon-plus"></i></button></div>
    <button class="tpl-chat-thread-item flex items-center justify-between p-2 rounded-lg bg-gray-50"><span class="text-sm">设计一个聊天页</span><span class="font-size-12 text-muted-foreground">2m</span></button>
    <button class="tpl-chat-thread-item flex items-center justify-between p-2 rounded-lg"><span class="text-sm">工具调用卡片</span><span class="font-size-12 text-muted-foreground">1h</span></button>
  </aside>
  <section class="flex flex-col flex-1">
    <header class="tpl-chat-thread-header flex items-center justify-between p-3 border"><span class="font-medium">设计一个聊天页</span><span class="font-size-12 text-muted-foreground">Fable 5.1</span></header>
    <div class="flex flex-col gap-2 p-3">
      <div class="flex justify-end"><article class="tpl-chat-message p-3 rounded-xl bg-gray-50 text-sm">帮我设计聊天页</article></div>
      <div class="flex justify-start"><article class="tpl-chat-message p-3 rounded-xl border text-sm">可以拆成线程、消息和输入区。</article></div>
    </div>
    <div class="tpl-chat-composer p-3 border"><div class="p-3 border rounded-xl text-sm text-muted-foreground">输入消息…</div></div>
  </section>
</div>
```

点击代码块上方的「预览」按钮查看完整聊天线程布局。
