/**
 * 组件与页面相关类型的聚合入口。
 *
 * @module
 */
import type { paginationtpl } from "../comps/navigation/pagination/types.ts";
/** 下拉选择类型命名空间。 */
import type * as selecttype from "../comps/forms/select/types.ts";
/** 对话框类型命名空间。 */
import type * as dialogtype from "../comps/feedback/dialog/type.ts";
/** 页面基础类型命名空间。 */
import type * as pagetypes from "../types/page.ts";
import type {
  DialogField,
  DialogOptions,
  DialogResult,
} from "../comps/feedback/dialog/open.ts";

export type {
  paginationtpl,
  selecttype,
  dialogtype,
  pagetypes,
  DialogField,
  DialogOptions,
  DialogResult,
};

export type { AccordionData, AccordionItem } from "../comps/data-display/accordion/tpl.ts";
export type { CardSize } from "../types/page.ts";
export type { MarkdownEditorData } from "../comps/forms/markdown-editor/tpl.ts";
export type { AvatarData } from "../element/avatar/index.ts";
export type { DrawerBackdrop, DrawerData, DrawerPlacement, DrawerSize } from "../comps/feedback/drawer/tpl.ts";
export type { DropdownData, DropdownItem } from "../comps/forms/dropdown/tpl.ts";
export type { FooterData, FooterLink } from "../comps/layout/footer/tpl.ts";
export type { FrameManagerData } from "../comps/layout/frame-manager/tpl.ts";
export type { HeaderData, HeaderNavItem } from "../comps/layout/header/tpl.ts";
export type { MainData } from "../comps/layout/main/tpl.ts";
export type { MenusData, MenuItem } from "../comps/navigation/menus/tpl.ts";
export type { MessageData, MessageType } from "../comps/feedback/message/tpl.ts";
export type { Model3DData } from "../element/model3d/index.ts";
export type { ModuleStep, ModuleStepsData } from "../comps/layout/module/tpl.ts";
export type { OpenFolderData, OpenFolderPathItem } from "../comps/navigation/open-folder/tpl.ts";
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
} from "../comps/data-display/table/tpl.ts";
export type {
  ChatAttachment,
  ChatAttachmentKind,
  ChatMessage,
  ChatMessagePart,
  ChatModel,
  ChatReasoning,
  ChatRole,
  ChatSource,
  ChatSuggestion,
  ChatThread,
  ChatToolCall,
} from "../comps/chat/types.ts";
