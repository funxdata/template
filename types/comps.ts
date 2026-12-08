/**
 * 组件与页面相关类型的聚合入口。
 *
 * @module
 */
import type { paginationtpl } from "../comps/pagination/types.ts";
/** 下拉选择类型命名空间。 */
import type * as selecttype from "../comps/select/types.ts";
/** 对话框类型命名空间。 */
import type * as dialogtype from "../comps/dialog/type.ts";
/** 页面基础类型命名空间。 */
import type * as pagetypes from "../types/page.ts";
import type {
  DialogField,
  DialogOptions,
  DialogResult,
} from "../comps/dialog/open.ts";

export type {
  paginationtpl,
  selecttype,
  dialogtype,
  pagetypes,
  DialogField,
  DialogOptions,
  DialogResult,
};

export type { AccordionData, AccordionItem } from "../comps/accordion/tpl.ts";
export type { AvatarData } from "../element/avatar/index.ts";
export type { DrawerData } from "../comps/drawer/tpl.ts";
export type { DropdownData, DropdownItem } from "../comps/dropdown/tpl.ts";
export type { FooterData, FooterLink } from "../comps/footer/tpl.ts";
export type { FrameManagerData } from "../comps/frame-manager/tpl.ts";
export type { HeaderData, HeaderNavItem } from "../comps/header/tpl.ts";
export type { MainData } from "../comps/main/tpl.ts";
export type { MenusData, MenuItem } from "../comps/menus/tpl.ts";
export type { MessageData, MessageType } from "../comps/message/tpl.ts";
export type { Model3DData } from "../element/model3d/index.ts";
export type { ModuleStep, ModuleStepsData } from "../comps/module/tpl.ts";
export type { OpenFolderData, OpenFolderPathItem } from "../comps/open-folder/tpl.ts";
export type { ProgressData } from "../element/progress/index.ts";
export type { TooltipData, TooltipPosition } from "../element/tooltip/index.ts";
export type { VideoData, VideoTrack } from "../element/video/index.ts";
export type {
  TableAction,
  TableCell,
  TableColumn,
  TableData,
  TableRow,
  TableToolbarData,
} from "../comps/table/tpl.ts";
