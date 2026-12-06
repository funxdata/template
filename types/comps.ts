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
