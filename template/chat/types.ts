import type {
  ChatMessage,
  ChatModel,
  ChatSuggestion,
  ChatThread,
} from "@/comps/chat/types.ts";
import type { Slot } from "@/types/page.ts";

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
    /** 输入框初始行数，默认 2 */
    rows?: number;
    /** 最大字符数，默认 4000 */
    maxlength?: number;
    /** 输入框自动增高的最大像素，默认 220 */
    maxHeight?: number;
    /** Enter 是否发送：false 时 Enter 换行，Ctrl/Cmd+Enter 发送，默认 true */
    enterSend?: boolean;
  };
  welcome?: {
    title?: string;
    description?: string;
    icon?: string;
    suggestions?: ChatSuggestion[];
  };
  /** 命名插槽：替换 chat 线程内的区块 */
  slots?: {
    threadList?: Slot;
    header?: Slot;
    /** 只支持 tpl；data 缺省为单条消息 */
    message?: Slot;
    welcome?: Slot;
    composer?: Slot;
  };
};
