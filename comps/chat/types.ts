/** 聊天角色。 */
export type ChatRole = "user" | "assistant" | "system";

export type ChatAttachmentKind = "image" | "document" | "file" | "audio";

/** 聊天附件。 */
export type ChatAttachment = {
  id?: string;
  name: string;
  size?: string;
  kind?: ChatAttachmentKind;
  url?: string;
  pages?: number;
};

/** 工具调用。 */
export type ChatToolCall = {
  name: string;
  status?: "running" | "success" | "error";
  args?: string;
  result?: string;
  duration?: string;
};

/** 推理 / 思维链。 */
export type ChatReasoning = {
  title?: string;
  content: string;
  duration?: string;
  open?: boolean;
};

/** 引用来源。 */
export type ChatSource = {
  title: string;
  url?: string;
  snippet?: string;
};

/** 消息片段。 */
export type ChatMessagePart =
  | { type: "text"; text: string }
  | { type: "code"; language?: string; code: string }
  | { type: "image"; src: string; alt?: string }
  | { type: "file"; attachment: ChatAttachment }
  | { type: "tool"; tool: ChatToolCall }
  | { type: "reasoning"; reasoning: ChatReasoning }
  | { type: "sources"; sources: ChatSource[] };

/** 单条聊天消息。 */
export type ChatMessage = {
  id?: string;
  role: ChatRole;
  name?: string;
  avatar?: string;
  content?: string;
  parts?: ChatMessagePart[];
  attachments?: ChatAttachment[];
  status?: "streaming" | "complete" | "error";
  createdAt?: string;
  actions?: boolean;
  branches?: { index: number; count: number };
};

/** 会话列表项。 */
export type ChatThread = {
  id: string;
  title: string;
  time?: string;
  unread?: boolean;
  active?: boolean;
};

/** 模型选项。 */
export type ChatModel = {
  id?: string;
  name: string;
  meta?: string;
};

/** 快捷提示。 */
export type ChatSuggestion = {
  title: string;
  prompt?: string;
  icon?: string;
};
