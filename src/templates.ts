/**
 * 内部注册表兼容入口。
 *
 * 模板表与注册 API 已迁移到 `comps/registry.ts`，这样既能通过
 * `@funxdata/template/templates` 公开发布，也不会因为 `src/` 被
 * `deno.json` 的 `publish.exclude` 排除而缺失依赖。
 *
 * 本文件保留原有导入路径，避免文档站与旧调用方失效。
 *
 * @module
 */
export {
  registerAllTemplates,
  registerTemplateSet,
  registerTemplates,
  templateDependencies,
  templates,
} from "../comps/registry.ts";
