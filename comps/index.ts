/**
 * 组件公共入口：组合组件、对话框、分页、选择、提示与格式化工具。
 *
 * @module
 */
import { message } from "./message/index.ts";
import { formatfileSize } from "./formate/size.ts";
import { DxDate } from "./formate/date.ts";
import { pagination } from "./pagination/index.ts";
import { select_option } from "./select/index.ts";
import { loading_tpl } from "../element/loading/index.ts";
import { DialogBox, DialogPreview, openDialog } from "./dialog/index.ts";

// 页面骨架
import {
  tpl_action,
  tpl_page_header,
  tpl_page_toolbar,
  tpl_section_header,
  tpl_page_empty,
  tpl_setting_item,
  tpl_setting_list,
  tpl_list_page,
} from "./page/tpl.ts";

// 导航
import { tpl_app_aside, tpl_tabs, tpl_breadcrumbs, tpl_vg_tabs } from "./nav/tpl.ts";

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
} from "./card/tpl.ts";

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
} from "./form/tpl.ts";

// 表格
import { tpl_table, tpl_table_set, tpl_table_setting } from "./table/tpl.ts";

// 布局
import { tpl_shell, tpl_thread, tpl_thread_message } from "./layout/tpl.ts";

// 对话框模板
import {
  tpl_dialog_alert,
  tpl_dialog_confirm,
  tpl_dialog_form,
  tpl_dialog_input,
} from "./dialog/index.ts";

// 基础组件
import { tpl_accordion } from "./accordion/tpl.ts";
import { tpl_avatar } from "../element/avatar/index.ts";
import { tpl_drawer, tpl_drawer_form } from "./drawer/tpl.ts";
import { tpl_dropdown } from "./dropdown/tpl.ts";
import { tpl_footer } from "./footer/tpl.ts";
import { tpl_frame_manager } from "./frame-manager/tpl.ts";
import { tpl_header, tpl_header_preview } from "./header/tpl.ts";
import { tpl_main } from "./main/tpl.ts";
import { tpl_menus } from "./menus/tpl.ts";
import { tpl_message } from "./message/tpl.ts";
import { tpl_model3d } from "../element/model3d/index.ts";
import { tpl_module_steps } from "./module/tpl.ts";
import { tpl_open_folder } from "./open-folder/tpl.ts";
import { tpl_progress } from "../element/progress/index.ts";
import { tpl_tooltip } from "../element/tooltip/index.ts";
import { tpl_video } from "../element/video/index.ts";
import { tpl_rate } from "../element/rate/index.ts";
import { tpl_statistic } from "./statistic/tpl.ts";

export {
  message,
  formatfileSize,
  DxDate,
  pagination,
  select_option,
  loading_tpl,
  DialogBox,
  DialogPreview,
  openDialog,
  // 页面骨架
  tpl_action,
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
};

export type { DialogField, DialogOptions, DialogResult } from "./dialog/index.ts";
export type { ShellData, ThreadData, ThreadMessage } from "./layout/tpl.ts";
export type { AccordionData, AccordionItem } from "./accordion/tpl.ts";
export type { AvatarData } from "../element/avatar/index.ts";
export type { DrawerData } from "./drawer/tpl.ts";
export type { TableAction, TableCell, TableColumn, TableData, TableRow, TableToolbarData } from "./table/tpl.ts";
export type { DropdownData, DropdownItem } from "./dropdown/tpl.ts";
export type { FooterData, FooterLink } from "./footer/tpl.ts";
export type { FrameManagerData } from "./frame-manager/tpl.ts";
export type { HeaderData, HeaderNavItem } from "./header/tpl.ts";
export type { MainData } from "./main/tpl.ts";
export type { MenusData, MenuItem } from "./menus/tpl.ts";
export type { MessageData, MessageType } from "./message/tpl.ts";
export type { Model3DData } from "../element/model3d/index.ts";
export type { ModuleStep, ModuleStepsData } from "./module/tpl.ts";
export type { OpenFolderData, OpenFolderPathItem } from "./open-folder/tpl.ts";
export type { ProgressData } from "../element/progress/index.ts";
export type { TooltipData, TooltipPosition } from "../element/tooltip/index.ts";
export type { VideoData, VideoTrack } from "../element/video/index.ts";
export type { RateData } from "../element/rate/types.ts";
export type { StatisticData } from "./statistic/tpl.ts";
export type {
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
