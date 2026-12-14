/** 步骤项，与 module 共用。 */
export type ModuleStep = {
  title: string;
  status?: "done" | "current" | "todo";
};

/** 模块步骤条数据。 */
export type ModuleStepsData = {
  steps: ModuleStep[];
  current?: number;
  /** 生成 id 的实例 key */
  key?: string;
  /** 步骤内容（插槽） */
  body?: string;
  /** 底部按钮 HTML（插槽） */
  actions?: string;
};

/** 模块步骤条：`vg-module-steps`，与 frame-manager 共用。 */
export const tpl_module_steps = `
<div class="vg-module-steps"<% if (it.key) { %> id="<%= it.key %>"<% } %>>
  <ol class="vg-module-steps-list">
    <% ;(it.steps || []).forEach(function(step, index){ %>
      <% var state = step.status || (index === it.current ? 'current' : index < it.current ? 'done' : 'todo'); %>
      <li class="vg-module-steps-item <%= state %>"
          <% if (state === 'current') { %>aria-current="step"<% } %>>
        <span class="vg-module-steps-index"><%= index + 1 %></span>
        <span class="vg-module-steps-title"><%= step.title %></span>
      </li>
    <% }) %>
  </ol>
  <% if (it.body) { %><div class="vg-module-steps-body"><%~ it.body %></div><% } %>
  <% if (it.actions) { %><div class="vg-module-steps-button"><div><%~ it.actions %></div></div><% } %>
</div>
`;
