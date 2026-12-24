/**
 * 模板注册表与按需注册 API。
 *
 * - `templates`：模板名 → 模板字符串的全量注册表；
 * - `templateDependencies`：模板之间的静态 include 依赖；
 * - `registerTemplateSet`：按名字注册模板并递归补齐依赖；
 * - `registerAllTemplates`：注册全部模板。
 *
 * @module
 */
import type { Tpl } from "@funxdata/pages/tplstype";

import { tpl_pagination } from "@/comps/navigation/pagination/index.ts";
import { tpl_action, tpl_list_page, tpl_page, tpl_page_body, tpl_page_empty, tpl_page_header, tpl_page_section, tpl_page_toolbar, tpl_section_header, tpl_setting_item, tpl_setting_list } from "@/comps/layout/page/tpl.ts";
import { tpl_app_aside, tpl_breadcrumbs, tpl_tabs, tpl_vg_tabs } from "@/comps/navigation/nav/tpl.ts";
import { tpl_add_card, tpl_design_card, tpl_design_grid, tpl_file_card, tpl_media_card, tpl_media_grid, tpl_project_add_card, tpl_project_card, tpl_project_card_v2, tpl_project_grid } from "@/comps/data-display/card/tpl.ts";
import { tpl_field, tpl_field_input, tpl_field_select, tpl_field_textarea, tpl_field_upload, tpl_form_actions, tpl_form_row, tpl_form_section, tpl_input, tpl_search, tpl_upload_row } from "@/comps/forms/form/tpl.ts";
import { tpl_table, tpl_table_set, tpl_table_setting } from "@/comps/data-display/table/tpl.ts";
import { tpl_shell, tpl_thread, tpl_thread_message } from "@/comps/layout/shell/tpl.ts";
import { tpl_dialog_alert, tpl_dialog_confirm, tpl_dialog_form, tpl_dialog_input } from "@/comps/feedback/dialog/extra.ts";
import { tpl_chat_action_bar, tpl_chat_attachment, tpl_chat_branch_picker, tpl_chat_composer, tpl_chat_confirm, tpl_chat_edit_composer, tpl_chat_error, tpl_chat_image, tpl_chat_images, tpl_chat_loading, tpl_chat_message, tpl_chat_message_part, tpl_chat_model_selector, tpl_chat_reasoning, tpl_chat_sources, tpl_chat_suggestions, tpl_chat_thread, tpl_chat_thread_header, tpl_chat_thread_list, tpl_chat_thread_list_item, tpl_chat_tool_call, tpl_chat_video, tpl_chat_welcome } from "@/comps/chat/index.ts";
import {
  tpl_chat_sidebar_shell,
  tpl_chat_header_shell,
  tpl_chat_composer_shell,
  tpl_chat_message_dispatch,
  tpl_chat_tool_msg,
  tpl_chat_form,
  tpl_chat_user_msg,
  tpl_chat_assistant_msg,
  tpl_chat_header_bar,
  tpl_chat_slidebar,
  tpl_chat_slidebar_menu,
} from "@/comps/chat/shells.ts";
import {
  tpl_device_app,
  tpl_device_card,
  tpl_device_form,
} from "@/comps/business/device.ts";
import {
  tpl_material_card,
  tpl_material_preview,
} from "@/comps/business/material.ts";
import { tpl_plugin_card } from "@/comps/business/plugin.ts";
import {
  tpl_workspace_design_card,
  tpl_workspace_version_list,
  tpl_workspace_screen_picker_list,
  tpl_workspace_add_source,
  tpl_workspace_dir_rule,
} from "@/comps/business/workspace.ts";
import { tpl_design_choose, tpl_design_soft_list } from "@/comps/business/design.ts";
import { chatinput_tpl } from "@/comps/chat/input/index.ts";
import { tpl_accordion } from "@/comps/data-display/accordion/tpl.ts";
import { tpl_markdown_editor } from "@/comps/forms/markdown-editor/tpl.ts";
import { tpl_avatar } from "@/element/avatar/index.ts";
import { tpl_drawer, tpl_drawer_form } from "@/comps/feedback/drawer/tpl.ts";
import { tpl_dropdown } from "@/comps/forms/dropdown/tpl.ts";
import { tpl_footer } from "@/comps/layout/footer/tpl.ts";
import { tpl_frame_manager } from "@/comps/layout/frame-manager/tpl.ts";
import { tpl_header, tpl_header_preview } from "@/comps/layout/header/tpl.ts";
import { tpl_main } from "@/comps/layout/main/tpl.ts";
import { tpl_menus } from "@/comps/navigation/menus/tpl.ts";
import { tpl_message } from "@/comps/feedback/message/tpl.ts";
import { tpl_model3d } from "@/element/model3d/index.ts";
import { tpl_module_steps } from "@/comps/layout/module/tpl.ts";
import { tpl_open_folder } from "@/comps/navigation/open-folder/tpl.ts";
import { tpl_progress } from "@/element/progress/index.ts";
import { tpl_tooltip } from "@/element/tooltip/index.ts";
import { tpl_video } from "@/element/video/index.ts";
import { tpl_icon } from "@/element/icon/index.ts";
import { tpl_label } from "@/element/label/index.ts";
import { tpl_image_preview } from "@/element/images/index.ts";
import { app_tpl, chattpl, dashboard_tpl, detail_tpl, docs_tpl, exception_tpl, form_tpl, list_tpl, material_tpl, project_tpl, result_tpl, setting_tpl, skills_tpl, taskflows_tpl, workspace_tpl } from "@/template/index.ts";
import { tpl_rate } from "@/element/rate/index.ts";
import { tpl_statistic } from "@/comps/data-display/statistic/tpl.ts";
import { tpl_alert, tpl_page_error, tpl_page_loading } from "@/comps/feedback/state/tpl.ts";

/**
 * 模板依赖表：模板名 → 它通过 `include("静态名", ...)` 依赖的模板。
 *
 * 动态 include（`it.empty.tpl`、`slots.*.tpl`、`tpl_shell.asideTpl`、
 * `tpl_thread.headerTpl` 等）无法静态收集，调用方需要自行注册。
 */
export const templateDependencies: Record<string, string[]> = {
  // 整页模板
  app_tpl: ["tpl_app_aside"],
  material_tpl: ["tpl_media_grid", "tpl_tabs"],
  project_tpl: ["tpl_project_grid"],
  workspace_tpl: [
    "tpl_page_header",
    "tpl_tabs",
    "tpl_breadcrumbs",
    "tpl_design_grid",
    "tpl_action",
  ],
  setting_tpl: [
    "tpl_page_header",
    "tpl_section_header",
    "tpl_setting_list",
    "tpl_tabs",
  ],
  chattpl: ["tpl_chat_thread"],
  list_tpl: [
    "tpl_list_page",
    "tpl_pagination",
    "tpl_table",
    "tpl_table_set",
    "tpl_table_setting",
    "tpl_vg_tabs",
  ],
  form_tpl: ["tpl_drawer_form", "tpl_form_section", "tpl_form_actions"],
  dashboard_tpl: ["tpl_statistic"],
  skills_tpl: ["tpl_page_header", "tpl_page_empty", "tpl_accordion", "tpl_markdown_editor"],
  taskflows_tpl: ["tpl_page_header", "tpl_section_header", "tpl_page_empty", "tpl_markdown_editor"],

  // 页面骨架（tpl_page 的 header/toolbar/body 由 renderSlot 的 fallback 参数注入）
  tpl_page: ["tpl_page_header", "tpl_page_toolbar", "tpl_page_body"],
  tpl_page_header: ["tpl_action"],
  tpl_page_toolbar: ["tpl_search", "tpl_action", "tpl_pagination"],
  tpl_page_body: ["tpl_page_section"],
  tpl_page_section: ["tpl_section_header"],
  tpl_setting_item: ["tpl_action"],
  tpl_setting_list: ["tpl_setting_item", "tpl_page_empty"],

  // 卡片
  tpl_media_card: ["tpl_action"],
  tpl_design_card: ["tpl_action"],
  tpl_media_grid: ["tpl_media_card", "tpl_page_empty"],
  tpl_project_grid: ["tpl_add_card", "tpl_project_card", "tpl_page_empty"],
  tpl_design_grid: ["tpl_design_card", "tpl_page_empty"],

  // 表单
  tpl_form_row: ["tpl_action"],
  tpl_form_section: ["tpl_field"],
  tpl_markdown_editor: ["tpl_tabs"],

  // 布局
  tpl_frame_manager: ["tpl_module_steps"],
  tpl_thread: ["tpl_thread_message"],

  // 对话框
  tpl_dialog_input: ["tpl_dialog_form"],

  // 状态
  tpl_page_error: ["tpl_action"],

  // chat
  tpl_chat_thread: [
    "tpl_chat_thread_list",
    "tpl_chat_thread_header",
    "tpl_chat_welcome",
    "tpl_chat_message",
    "tpl_chat_composer",
  ],
  tpl_chat_thread_header: ["tpl_chat_model_selector"],
  tpl_chat_thread_list: ["tpl_chat_thread_list_item"],
  tpl_chat_welcome: ["tpl_chat_suggestions"],
  tpl_chat_message: [
    "tpl_chat_message_part",
    "tpl_chat_attachment",
    "tpl_chat_action_bar",
    "tpl_chat_branch_picker",
  ],
  tpl_chat_message_part: [
    "tpl_chat_attachment",
    "tpl_chat_image",
    "tpl_chat_images",
    "tpl_chat_video",
    "tpl_chat_confirm",
    "tpl_chat_tool_call",
    "tpl_chat_reasoning",
    "tpl_chat_sources",
  ],
  tpl_chat_images: ["tpl_chat_image"],
  tpl_chat_composer: ["tpl_chat_attachment", "tpl_chat_model_selector"],
  // 迁移自 dytescn/ui 的业务模板
  tpl_chat_message_dispatch: ["tpl_chat_user_msg", "tpl_chat_tool_msg", "tpl_chat_assistant_msg"],
  tpl_device_app: ["tpl_page_header", "tpl_search", "tpl_action"],
};

/**
 * 模板注册表：name -> 模板字符串
 * 组件之间通过 include("name", data) 组合，页面通过 app_tpl 的 it.page 动态载入。
 */
export const templates: Record<string, string> = {
  // 页面
  material_tpl,
  project_tpl,
  workspace_tpl,
  setting_tpl,
  chattpl,
  docs_tpl,
  app_tpl,
  list_tpl,
  form_tpl,
  dashboard_tpl,
  result_tpl,
  exception_tpl,
  detail_tpl,
  skills_tpl,
  taskflows_tpl,

  // 骨架
  tpl_action,
  tpl_page,
  tpl_page_body,
  tpl_page_section,
  tpl_page_header,
  tpl_page_toolbar,
  tpl_section_header,
  tpl_page_empty,
  tpl_setting_item,
  tpl_setting_list,

  // 导航
  tpl_app_aside,
  tpl_tabs,
  tpl_breadcrumbs,

  // 卡片
  tpl_media_card,
  tpl_project_card,
  tpl_design_card,
  tpl_add_card,
  tpl_media_grid,
  tpl_project_grid,
  tpl_design_grid,

  // 表单
  tpl_search,
  tpl_input,
  tpl_form_row,
  tpl_upload_row,

  // 布局
  tpl_shell,
  tpl_thread,
  tpl_thread_message,

  // 对话框
  tpl_dialog_alert,
  tpl_dialog_confirm,
  tpl_dialog_form,
  tpl_dialog_input,

  // 聊天页依赖的子模板
  chat_input: chatinput_tpl,

  // 详细 chat 组件
  tpl_chat_thread,
  tpl_chat_thread_header,
  tpl_chat_thread_list,
  tpl_chat_thread_list_item,
  tpl_chat_welcome,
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
  tpl_chat_composer,
  tpl_chat_model_selector,
  tpl_chat_suggestions,

  // 复用既有组件，统一使用 tpl_ 前缀注册，避免与其他库重名
  tpl_pagination,

  // 新增基础组件
  tpl_accordion,
  tpl_markdown_editor,
  tpl_avatar,
  tpl_drawer,
  tpl_dropdown,
  tpl_footer,
  tpl_frame_manager,
  tpl_header,
  tpl_header_preview,
  tpl_main,
  tpl_menus,
  tpl_message,
  tpl_model3d,
  tpl_module_steps,
  tpl_open_folder,
  tpl_progress,
  tpl_tooltip,
  tpl_video,

  // 新增元素
  tpl_icon,
  tpl_label,
  tpl_image_preview,

  // 旧项目页面结构兼容
  tpl_list_page,
  tpl_vg_tabs,
  tpl_project_card_v2,
  tpl_file_card,
  tpl_project_add_card,
  tpl_field,
  tpl_field_input,
  tpl_field_textarea,
  tpl_field_select,
  tpl_field_upload,
  tpl_form_section,
  tpl_form_actions,
  tpl_drawer_form,
  tpl_table,
  tpl_table_set,
  tpl_table_setting,

  // 评分与统计
  tpl_rate,
  tpl_statistic,

  // 通用状态
  tpl_page_loading,
  tpl_page_error,
  tpl_alert,

  // 迁移自 dytescn/ui 的业务模板
  tpl_chat_sidebar_shell,
  tpl_chat_header_shell,
  tpl_chat_composer_shell,
  tpl_chat_message_dispatch,
  tpl_chat_tool_msg,
  tpl_chat_form,
  tpl_chat_user_msg,
  tpl_chat_assistant_msg,
  tpl_chat_header_bar,
  tpl_chat_slidebar,
  tpl_chat_slidebar_menu,
  tpl_device_app,
  tpl_device_card,
  tpl_device_form,
  tpl_material_card,
  tpl_material_preview,
  tpl_plugin_card,
  tpl_workspace_design_card,
  tpl_workspace_version_list,
  tpl_workspace_screen_picker_list,
  tpl_workspace_add_source,
  tpl_workspace_dir_rule,
  tpl_design_choose,
  tpl_design_soft_list,
};

/**
 * 按名字注册模板，并递归注册 `templateDependencies` 中的静态依赖。
 *
 * 模板会同时写入同步与异步缓存：`Tpl.loadTemplate` 默认只写 `templatesSync`，
 * 而 `renderStringAsync` 的 include 走 `templatesAsync`，两边都注册后才能
 * 在 sync / async 渲染中互相 include。
 *
 * @param tpl Tpl 实例
 * @param names 需要注册的模板名（页面模板、组件模板均可）
 * @param registry 模板表，默认使用本模块的 `templates`
 * @throws 模板名在 registry 中不存在时抛出带名字的错误
 */
export const registerTemplateSet = (
  tpl: Tpl,
  names: string[],
  registry: Record<string, string> = templates,
): void => {
  const seen = new Set<string>();

  const visit = (name: string): void => {
    if (seen.has(name)) return;
    seen.add(name);

    const source = registry[name];
    if (source === undefined) {
      throw new Error(`模板未定义: ${name}`);
    }

    const compiled = tpl.compile(source);
    tpl.loadTemplate(name, compiled);
    tpl.loadTemplate(name, compiled, { async: true });

    for (const dependency of templateDependencies[name] ?? []) {
      visit(dependency);
    }
  };

  for (const name of names) visit(name);
};

/** 注册全部模板（等价于 `registerTemplateSet(tpl, Object.keys(templates))`）。 */
export const registerAllTemplates = (tpl: Tpl): void => {
  registerTemplateSet(tpl, Object.keys(templates));
};

/**
 * 注册全部模板。
 *
 * 保留该名称是为了兼容已有调用方（`src/templates.ts`、文档站），
 * 新代码建议使用 `registerTemplateSet` 做按需注册。
 */
export const registerTemplates = (tpl: Tpl): void => {
  registerAllTemplates(tpl);
};
