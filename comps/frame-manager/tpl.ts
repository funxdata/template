import type { ModuleStep, ModuleStepsData } from "../module/tpl.ts";

/** 框架容器数据，与 module 共用步骤条。 */
export type FrameManagerData = ModuleStepsData & {
  /** 框架内容（插槽） */
  content: string;
};

/** 框架容器：步骤条 + 内容区，步骤条复用 `tpl_module_steps`。 */
export const tpl_frame_manager = `
<div class="vg-frame-manager">
  <%~ include("tpl_module_steps", {
    steps: it.steps,
    current: it.current,
    key: it.key,
    actions: it.actions
  }) %>
  <div class="vg-frame-manager-body"><%~ it.content %></div>
</div>
`;

export type { ModuleStep, ModuleStepsData };
