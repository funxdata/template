import type {
  ChatMessage,
  ChatModel,
  ChatSuggestion,
  ChatThread,
} from "@/comps/chat/types.ts";

/** 聊天页数据。 */
export type ChatPageData = {
  name?: string;
  showThreadList?: boolean;
  threads?: ChatThread[];
  header?: {
    title?: string;
    subtitle?: string;
    model?: ChatModel & { options?: ChatModel[] };
  };
  messages?: ChatMessage[];
  composer?: {
    placeholder?: string;
    value?: string;
    streaming?: boolean;
    attachments?: Array<{ name: string; size?: string; kind?: "image" | "document" | "file" | "audio" }>;
    model?: ChatModel & { options?: ChatModel[] };
  };
  welcome?: {
    title?: string;
    description?: string;
    icon?: string;
    suggestions?: ChatSuggestion[];
  };
};
