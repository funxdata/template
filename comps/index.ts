/**
 * 组件公共入口：组合组件、对话框、分页、选择、提示与格式化工具。
 *
 * @module
 */
import { message } from "./feedback/message/index.ts";
import { formatfileSize } from "./utils/formate/size.ts";
import { DxDate } from "./utils/formate/date.ts";
import { pagination, tpl_pagination } from "./navigation/pagination/index.ts";
import { select_option } from "./forms/select/index.ts";
import { loading_tpl } from "../element/loading/index.ts";
import { DialogBox, DialogPreview, openDialog } from "./feedback/dialog/index.ts";

// 页面骨架
import {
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
  tpl_list_page,
} from "./layout/page/tpl.ts";

// 导航
import { tpl_app_aside, tpl_tabs, tpl_breadcrumbs, tpl_vg_tabs } from "./navigation/nav/tpl.ts";

// 卡片
import {
  tpl_media_card,
  tpl_project_card,
  tpl_design_card,
  tpl_add_card,
  tpl_media_grid,
  tpl_project_grid,
  tpl_design_grid,
  tpl_project_card_v2,
  tpl_file_card,
  tpl_project_add_card,
} from "./data-display/card/tpl.ts";

// 表单
import {
  tpl_search,
  tpl_input,
  tpl_form_row,
  tpl_upload_row,
  tpl_field,
  tpl_field_input,
  tpl_field_textarea,
  tpl_field_select,
  tpl_field_upload,
  tpl_form_section,
  tpl_form_actions,
} from "./forms/form/tpl.ts";

// 表格
import { tpl_table, tpl_table_set, tpl_table_setting } from "./data-display/table/tpl.ts";

// 布局
import { tpl_shell, tpl_thread, tpl_thread_message } from "./layout/shell/tpl.ts";

// 对话框模板
import {
  tpl_dialog_alert,
  tpl_dialog_confirm,
  tpl_dialog_form,
  tpl_dialog_input,
} from "./feedback/dialog/index.ts";

// 聊天组件
import {
  tpl_chat_action_bar,
  tpl_chat_attachment,
  tpl_chat_branch_picker,
  tpl_chat_composer,
  tpl_chat_confirm,
  tpl_chat_edit_composer,
  tpl_chat_error,
  tpl_chat_image,
  tpl_chat_images,
  tpl_chat_loading,
  tpl_chat_message,
  tpl_chat_message_part,
  tpl_chat_model_selector,
  tpl_chat_reasoning,
  tpl_chat_sources,
  tpl_chat_suggestions,
  tpl_chat_thread,
  tpl_chat_thread_header,
  tpl_chat_thread_list,
  tpl_chat_thread_list_item,
  tpl_chat_tool_call,
  tpl_chat_video,
  tpl_chat_welcome,
} from "./chat/index.ts";

// 基础组件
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
} from "./chat/shells.ts";
import {
  tpl_device_app,
  tpl_device_card,
  tpl_device_form,
} from "./business/device.ts";
import {
  tpl_material_card,
  tpl_material_preview,
} from "./business/material.ts";
import { tpl_plugin_card } from "./business/plugin.ts";
import {
  tpl_workspace_design_card,
  tpl_workspace_version_list,
  tpl_workspace_screen_picker_list,
  tpl_workspace_add_source,
  tpl_workspace_dir_rule,
  DEFAULT_COVER,
} from "./business/workspace.ts";
import { tpl_design_choose, tpl_design_soft_list } from "./business/design.ts";
import {
  icon_coreldraw,
  icon_photoshop,
  icon_indesign,
  icon_illustrator,
  icon_digitalscreen,
  icon_default,
  getDesignIcon,
  getDesignIconByExtension,
  getDesignIconByType,
} from "./utils/design-icons.ts";

import { tpl_accordion } from "./data-display/accordion/tpl.ts";
import { tpl_markdown_editor } from "./forms/markdown-editor/tpl.ts";
import { tpl_avatar } from "../element/avatar/index.ts";
import { tpl_drawer, tpl_drawer_form } from "./feedback/drawer/tpl.ts";
import { tpl_dropdown } from "./forms/dropdown/tpl.ts";
import { tpl_footer } from "./layout/footer/tpl.ts";
import { tpl_frame_manager } from "./layout/frame-manager/tpl.ts";
import { tpl_header, tpl_header_preview } from "./layout/header/tpl.ts";
import { tpl_main } from "./layout/main/tpl.ts";
import { tpl_menus } from "./navigation/menus/tpl.ts";
import { tpl_message } from "./feedback/message/tpl.ts";
import { tpl_model3d } from "../element/model3d/index.ts";
import { tpl_module_steps } from "./layout/module/tpl.ts";
import { tpl_open_folder } from "./navigation/open-folder/tpl.ts";
import { tpl_progress } from "../element/progress/index.ts";
import { tpl_tooltip } from "../element/tooltip/index.ts";
import { tpl_video } from "../element/video/index.ts";
import { tpl_rate } from "../element/rate/index.ts";
import { tpl_statistic } from "./data-display/statistic/tpl.ts";
import {
  tpl_alert,
  tpl_page_error,
  tpl_page_loading,
} from "./feedback/state/tpl.ts";

export {
  message,
  formatfileSize,
  DxDate,
  pagination,
  tpl_pagination,
  select_option,
  loading_tpl,
  DialogBox,
  DialogPreview,
  openDialog,
  // 页面骨架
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
  tpl_list_page,
  // 导航
  tpl_app_aside,
  tpl_tabs,
  tpl_breadcrumbs,
  tpl_vg_tabs,
  // 卡片
  tpl_media_card,
  tpl_project_card,
  tpl_design_card,
  tpl_add_card,
  tpl_media_grid,
  tpl_project_grid,
  tpl_design_grid,
  tpl_project_card_v2,
  tpl_file_card,
  tpl_project_add_card,
  // 表单
  tpl_search,
  tpl_input,
  tpl_form_row,
  tpl_upload_row,
  tpl_field,
  tpl_field_input,
  tpl_field_textarea,
  tpl_field_select,
  tpl_field_upload,
  tpl_form_section,
  tpl_form_actions,
  // 表格
  tpl_table,
  tpl_table_set,
  tpl_table_setting,
  // 布局
  tpl_shell,
  tpl_thread,
  tpl_thread_message,
  // 对话框
  tpl_dialog_alert,
  tpl_dialog_confirm,
  tpl_dialog_form,
  tpl_dialog_input,
  // 基础组件
  tpl_accordion,
  tpl_markdown_editor,
  tpl_avatar,
  tpl_drawer,
  tpl_drawer_form,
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
  tpl_rate,
  tpl_statistic,
  // 通用状态
  tpl_page_loading,
  tpl_page_error,
  tpl_alert,
  // 聊天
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
  DEFAULT_COVER,
  icon_coreldraw,
  icon_photoshop,
  icon_indesign,
  icon_illustrator,
  icon_digitalscreen,
  icon_default,
  getDesignIcon,
  getDesignIconByExtension,
  getDesignIconByType,
};

export type { DialogField, DialogOptions, DialogResult } from "./feedback/dialog/index.ts";
export type { ShellData, ThreadData, ThreadMessage } from "./layout/shell/tpl.ts";
export type { AccordionData, AccordionItem } from "./data-display/accordion/tpl.ts";
export type { MarkdownEditorData } from "./forms/markdown-editor/tpl.ts";
export type { AvatarData } from "../element/avatar/index.ts";
export type { DrawerBackdrop, DrawerData, DrawerPlacement, DrawerSize } from "./feedback/drawer/tpl.ts";
export type { TableAction, TableCell, TableColumn, TableData, TableRow, TableToolbarData } from "./data-display/table/tpl.ts";
export type { DropdownData, DropdownItem } from "./forms/dropdown/tpl.ts";
export type { FooterData, FooterLink } from "./layout/footer/tpl.ts";
export type { FrameManagerData } from "./layout/frame-manager/tpl.ts";
export type { HeaderData, HeaderNavItem } from "./layout/header/tpl.ts";
export type { MainData } from "./layout/main/tpl.ts";
export type { MenusData, MenuItem } from "./navigation/menus/tpl.ts";
export type { MessageData, MessageType } from "./feedback/message/tpl.ts";
export type { Model3DData } from "../element/model3d/index.ts";
export type { ModuleStep, ModuleStepsData } from "./layout/module/tpl.ts";
export type { OpenFolderData, OpenFolderPathItem } from "./navigation/open-folder/tpl.ts";
export type { ProgressData } from "../element/progress/index.ts";
export type { TooltipData, TooltipPosition } from "../element/tooltip/index.ts";
export type { VideoData, VideoTrack } from "../element/video/index.ts";
export type { RateData } from "../element/rate/types.ts";
export type { StatisticData } from "./data-display/statistic/tpl.ts";
export type {
  ChatAttachment,
  ChatAttachmentKind,
  ChatConfirm,
  ChatImage,
  ChatMessage,
  ChatMessagePart,
  ChatModel,
  ChatVideo,
  ChatReasoning,
  ChatRole,
  ChatSource,
  ChatSuggestion,
  ChatThread,
  ChatToolCall,
} from "./chat/types.ts";
export type {
  CardSize,
  NavItem,
  TabItem,
  PageAction,
  SearchConfig,
  PaginationInfo,
  EmptyState,
  BreadcrumbItem,
  MediaCardItem,
  ProjectCardItem,
  DesignFileItem,
  SettingItem,
  UploadRow,
  PageBase,
} from "@/types/page.ts";
