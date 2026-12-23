/** 聊天角色。 */
export type ChatRole = "user" | "assistant" | "system";

export type ChatAttachmentKind = "image" | "document" | "file" | "audio" | "video";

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

/** 图片项：用于单图与多图网格。 */
export type ChatImage = {
  src: string;
  alt?: string;
  title?: string;
  caption?: string;
};

/** 视频项：用于对话内嵌视频。 */
export type ChatVideo = {
  src: string;
  type?: string;
  poster?: string;
  title?: string;
  caption?: string;
  controls?: boolean;
  /** 画面比例：16-9 / 4-3 / auto，默认 16-9 */
  aspect?: "16-9" | "4-3" | "auto";
  tracks?: Array<{ src: string; srclang?: string; label?: string; kind?: string }>;
};

/** 对话内联确认项：用于权限申请、危险操作等需要用户确认的场景。 */
export type ChatConfirm = {
  id?: string;
  title?: string;
  description?: string;
  /** 补充内容，例如将要执行的命令或访问路径 */
  detail?: string;
  /** 补充内容标题，例如「将要执行的命令」 */
  detailLabel?: string;
  icon?: string;
  confirmText?: string;
  cancelText?: string;
  /** 危险操作：确认按钮使用错误色 */
  danger?: boolean;
  /** 默认 pending；approved / denied 时只展示结果文案 */
  status?: "pending" | "approved" | "denied";
  approvedText?: string;
  deniedText?: string;
};

/** 消息片段。 */
export type ChatMessagePart =
  | { type: "text"; text: string }
  | { type: "code"; language?: string; code: string }
  | ({ type: "image" } & ChatImage)
  | { type: "images"; images: ChatImage[] }
  | { type: "video"; video: ChatVideo }
  | { type: "confirm"; confirm: ChatConfirm }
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
