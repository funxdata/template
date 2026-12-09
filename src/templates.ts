import type { Tpl } from "@funxdata/pages/tplstype";

import { pagination } from "@/comps/navigation/pagination/index.ts";
import { tpl_action, tpl_list_page, tpl_page_empty, tpl_page_header, tpl_page_toolbar, tpl_section_header, tpl_setting_item, tpl_setting_list } from "@/comps/layout/page/tpl.ts";
import { tpl_app_aside, tpl_breadcrumbs, tpl_tabs, tpl_vg_tabs } from "@/comps/navigation/nav/tpl.ts";
import { tpl_add_card, tpl_design_card, tpl_design_grid, tpl_file_card, tpl_media_card, tpl_media_grid, tpl_project_add_card, tpl_project_card, tpl_project_card_v2, tpl_project_grid } from "@/comps/data-display/card/tpl.ts";
import { tpl_field, tpl_field_input, tpl_field_select, tpl_field_textarea, tpl_field_upload, tpl_form_actions, tpl_form_row, tpl_form_section, tpl_input, tpl_search, tpl_upload_row } from "@/comps/forms/form/tpl.ts";
import { tpl_table, tpl_table_set, tpl_table_setting } from "@/comps/data-display/table/tpl.ts";
import { tpl_shell, tpl_thread, tpl_thread_message } from "@/comps/layout/shell/tpl.ts";
import { tpl_dialog_alert, tpl_dialog_confirm, tpl_dialog_form, tpl_dialog_input } from "@/comps/feedback/dialog/extra.ts";
import { aside_body, aside_footer, aside_header, screen_body, screen_footer, screen_header, tpl_chat_action_bar, tpl_chat_attachment, tpl_chat_branch_picker, tpl_chat_composer, tpl_chat_edit_composer, tpl_chat_error, tpl_chat_loading, tpl_chat_message, tpl_chat_message_part, tpl_chat_model_selector, tpl_chat_reasoning, tpl_chat_sources, tpl_chat_suggestions, tpl_chat_thread, tpl_chat_thread_header, tpl_chat_thread_list, tpl_chat_thread_list_item, tpl_chat_tool_call, tpl_chat_welcome } from "@/comps/chat/index.ts";
import { chatinput_tpl } from "@/comps/chat/input/index.ts";
import { tpl_accordion } from "@/comps/data-display/accordion/tpl.ts";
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
import { app_tpl, chattpl, dashboard_tpl, detail_tpl, docs_tpl, exception_tpl, form_tpl, list_tpl, material_tpl, project_tpl, result_tpl, setting_tpl, workspace_tpl } from "@/template/index.ts";
import { tpl_rate } from "@/element/rate/index.ts";
import { tpl_statistic } from "@/comps/data-display/statistic/tpl.ts";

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

  // 骨架
  tpl_action,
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
  chat_aside_header: aside_header,
  chat_aside_body: aside_body,
  chat_aside_footer: aside_footer,
  chat_screen_header: screen_header,
  chat_screen_body: screen_body,
  chat_screen_footer: screen_footer,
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
  tpl_pagination: pagination,

  // 新增基础组件
  tpl_accordion,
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
};

/**
 * 同时注册同步与异步缓存：
 * Tpl 的 loadTemplate 默认只写 templatesSync，而 renderStringAsync 的 include
 * 走 templatesAsync；两边都注册后，sync/async 渲染都可以 include。
 */
export const registerTemplates = (tpl: Tpl): void => {
  const compile = tpl.compile;
  if (!compile) throw new Error("Tpl.compile is not available");

  for (const [name, source] of Object.entries(templates)) {
    const compiled = compile.call(tpl, source);
    tpl.loadTemplate(name, compiled);
    tpl.loadTemplate(name, compiled, { async: true });
  }
};
