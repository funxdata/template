/**
 * 页面模板入口：应用壳与各业务页面模板。
 *
 * @module
 */
import { chattpl } from "./chat/index.ts";
import { app_tpl } from "./app/index.ts";
import { material_tpl } from "./material/index.ts";
import { project_tpl } from "./project/index.ts";
import { workspace_tpl } from "./workspace/index.ts";
import { setting_tpl } from "./setting/index.ts";
import { docs_tpl } from "./docs/index.ts";
import { list_tpl } from "./list/index.ts";
import { form_tpl } from "./form/index.ts";
import { dashboard_tpl } from "./dashboard/index.ts";
import { result_tpl } from "./result/index.ts";
import { exception_tpl } from "./exception/index.ts";
import { detail_tpl } from "./detail/index.ts";
import { skills_tpl } from "./skills/index.ts";
import { taskflows_tpl } from "./taskflows/index.ts";

export {
  chattpl,
  app_tpl,
  material_tpl,
  project_tpl,
  workspace_tpl,
  setting_tpl,
  docs_tpl,
  list_tpl,
  form_tpl,
  dashboard_tpl,
  result_tpl,
  exception_tpl,
  detail_tpl,
  skills_tpl,
  taskflows_tpl,
};

export type { AppShellData } from "./app/index.ts";
export type { MaterialPageData } from "./material/index.ts";
export type { ProjectPageData } from "./project/index.ts";
export type { WorkspacePageData } from "./workspace/index.ts";
export type { SettingPageData } from "./setting/index.ts";
export type { DocsPageData, DocItem, DocSection } from "./docs/index.ts";
export type { ChatPageData } from "./chat/types.ts";
export type { ListPageData } from "./list/index.ts";
export type { FormPageData, FormSection } from "./form/index.ts";
export type { DashboardPageData, DashboardAction, DashboardActivity } from "./dashboard/index.ts";
export type { ResultPageData, ResultAction, ResultStatus } from "./result/index.ts";
export type { ExceptionPageData } from "./exception/index.ts";
export type { DetailPageData, DetailItem, DetailAction } from "./detail/index.ts";
export type { SkillsPageData, SkillItem } from "./skills/index.ts";
export type { TaskflowsPageData, TaskflowStep, TaskflowEdge } from "./taskflows/index.ts";
