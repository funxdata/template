import { tpl_chat_thread } from "./thread/index.ts";
import { tpl_chat_thread_header } from "./thread/header.ts";
import { tpl_chat_thread_list } from "./thread/list.ts";
import { tpl_chat_thread_list_item } from "./thread/list-item.ts";
import { tpl_chat_welcome } from "./thread/welcome.ts";
import { tpl_chat_message } from "./message/index.ts";
import { tpl_chat_message_part } from "./message/part.ts";
import { tpl_chat_action_bar } from "./message/action-bar.ts";
import { tpl_chat_branch_picker } from "./message/branch-picker.ts";
import { tpl_chat_attachment } from "./message/attachment.ts";
import { tpl_chat_confirm } from "./message/confirm.ts";
import { tpl_chat_image, tpl_chat_images } from "./message/image.ts";
import { tpl_chat_video } from "./message/video.ts";
import { tpl_chat_reasoning } from "./message/reasoning.ts";
import { tpl_chat_tool_call } from "./message/tool-call.ts";
import { tpl_chat_sources } from "./message/sources.ts";
import { tpl_chat_error } from "./message/error.ts";
import { tpl_chat_loading } from "./message/loading.ts";
import { tpl_chat_edit_composer } from "./message/edit-composer.ts";
import { tpl_chat_composer } from "./composer/index.ts";
import { tpl_chat_model_selector } from "./composer/model-selector.ts";
import { tpl_chat_suggestions } from "./composer/suggestions.ts";

export {
  // 线程
  tpl_chat_thread,
  tpl_chat_thread_header,
  tpl_chat_thread_list,
  tpl_chat_thread_list_item,
  tpl_chat_welcome,
  // 消息
  tpl_chat_message,
  tpl_chat_message_part,
  tpl_chat_action_bar,
  tpl_chat_branch_picker,
  tpl_chat_attachment,
  tpl_chat_confirm,
  tpl_chat_image,
  tpl_chat_images,
  tpl_chat_video,
  tpl_chat_reasoning,
  tpl_chat_tool_call,
  tpl_chat_sources,
  tpl_chat_error,
  tpl_chat_loading,
  tpl_chat_edit_composer,
  // 输入
  tpl_chat_composer,
  tpl_chat_model_selector,
  tpl_chat_suggestions,
};

export type {
  ChatAttachment,
  ChatAttachmentKind,
  ChatConfirm,
  ChatImage,
  ChatMessage,
  ChatMessagePart,
  ChatModel,
  ChatVideo,
  ChatReasoning,
  ChatRole,
  ChatSource,
  ChatSuggestion,
  ChatThread,
  ChatToolCall,
} from "./types.ts";
