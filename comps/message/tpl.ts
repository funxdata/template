/** 提示条语义。 */
export type MessageType = "success" | "warn" | "error" | "info";

/** 提示条数据。 */
export type MessageData = {
  text: string;
  type?: MessageType;
  size?: "lg";
};

/** 提示条：`vg-message message-*`，与 `message` 行为函数共用 class 契约。 */
export const tpl_message = `
<div class="vg-message message-<%= it.type || 'info' %><%= it.size === 'lg' ? ' message-size-lg' : '' %>"
     role="alert"><%= it.text %></div>
`;
