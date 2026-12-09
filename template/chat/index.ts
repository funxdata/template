import type { ChatPageData } from "./types.ts";

/**
 * 聊天页模板：侧栏会话列表 + 线程消息流 + 输入区。
 * 详细子组件由 `comps/chat` 提供，通过 include 组合。
 */
export const chattpl: string = `
<%~ include("tpl_chat_thread", it) %>
`;

export type { ChatPageData };
