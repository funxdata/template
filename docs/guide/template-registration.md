# 模板注册与依赖

`@funxdata/template/templates` 导出模板注册表、依赖元数据和按需注册 API，
用于替代下游项目各自维护的 `templates: Record<string, string>`。

对应入口：

| 入口 | 文件 | 内容 |
| --- | --- | --- |
| `@funxdata/template/templates` | `comps/registry.ts` | `templates`、`templateDependencies`、`registerTemplateSet`、`registerAllTemplates`、`registerTemplates` |

`src/templates.ts` 保留为内部兼容入口，仅 re-export 上述符号；`src/` 不进入发布包。

---

## 1. 为什么需要注册表

模板之间通过 `include("名字", data)` 组合，依赖是字符串而不是 import：

- `tpl_page_toolbar` include `tpl_search`、`tpl_action`、`tpl_pagination`；
- `tpl_media_grid` include `tpl_media_card`、`tpl_page_empty`；
- `tpl_chat_thread` include 五个 chat 子模板。

下游只注册页面模板、漏注册组件模板时，错误只在运行时、且只在某个分支触发。
`registerTemplateSet` 会按 `templateDependencies` 递归补齐依赖，漏注册立即报错。

---

## 2. 全量注册

最简单的方式，注册 `templates` 里的全部模板：

```ts
import type { Tpl } from "@funxdata/pages/tplstype";
import { registerAllTemplates } from "@funxdata/template/templates";

const tpl = (globalThis as any).TplToHtml as Tpl;
registerAllTemplates(tpl);
```

`registerTemplates(tpl)` 是它的兼容别名：

```ts
import { registerTemplates } from "@funxdata/template/templates";
registerTemplates(tpl);
```

注册会同时写入 `templatesSync` 与 `templatesAsync`，因此
`renderString` 与 `renderStringAsync` 的 `include` 都能命中。

---

## 3. 按需注册

只注册实际用到的模板，依赖会自动补齐：

```ts
import { registerTemplateSet } from "@funxdata/template/templates";

// 自动注册 tpl_page、tpl_page_header、tpl_page_toolbar、tpl_page_body、
// tpl_page_section、tpl_section_header、tpl_action、tpl_search、tpl_pagination
registerTemplateSet(tpl, ["tpl_page"]);
```

签名为：

```ts
registerTemplateSet(
  tpl: Tpl,
  names: string[],
  registry: Record<string, string> = templates,
): void;
```

- `names`：入口模板名，可以同时传多个；
- `registry`：默认使用内置 `templates`，测试或自定义场景可以传入自己的表；
- 模板名不存在时抛出 `模板未定义: <name>`，不会静默跳过。

---

## 4. 依赖表

`templateDependencies` 与模板源码中的静态 `include("名字", ...)` 保持同步，
由 `tests/dependencies_test.ts` 校验。

### 整页模板

| 模板 | 依赖 |
| --- | --- |
| `app_tpl` | `tpl_app_aside` |
| `material_tpl` | `tpl_media_grid`、`tpl_tabs` |
| `project_tpl` | `tpl_project_grid` |
| `workspace_tpl` | `tpl_page_header`、`tpl_tabs`、`tpl_breadcrumbs`、`tpl_design_grid`、`tpl_action` |
| `setting_tpl` | `tpl_page_header`、`tpl_section_header`、`tpl_setting_list`、`tpl_tabs` |
| `chattpl` | `tpl_chat_thread` |
| `list_tpl` | `tpl_list_page`、`tpl_pagination`、`tpl_table`、`tpl_table_set`、`tpl_table_setting`、`tpl_vg_tabs` |
| `form_tpl` | `tpl_drawer_form`、`tpl_form_section`、`tpl_form_actions` |
| `dashboard_tpl` | `tpl_statistic` |

### 页面骨架与卡片

| 模板 | 依赖 |
| --- | --- |
| `tpl_page` | `tpl_page_header`、`tpl_page_toolbar`、`tpl_page_body` |
| `tpl_page_header` | `tpl_action` |
| `tpl_page_toolbar` | `tpl_search`、`tpl_action`、`tpl_pagination` |
| `tpl_page_body` | `tpl_page_section` |
| `tpl_page_section` | `tpl_section_header` |
| `tpl_setting_item` | `tpl_action` |
| `tpl_setting_list` | `tpl_setting_item`、`tpl_page_empty` |
| `tpl_media_card` | `tpl_action` |
| `tpl_design_card` | `tpl_action` |
| `tpl_media_grid` | `tpl_media_card`、`tpl_page_empty` |
| `tpl_project_grid` | `tpl_add_card`、`tpl_project_card`、`tpl_page_empty` |
| `tpl_design_grid` | `tpl_design_card`、`tpl_page_empty` |

### 表单、布局与对话框

| 模板 | 依赖 |
| --- | --- |
| `tpl_form_row` | `tpl_action` |
| `tpl_form_section` | `tpl_field` |
| `tpl_frame_manager` | `tpl_module_steps` |
| `tpl_thread` | `tpl_thread_message` |
| `tpl_dialog_input` | `tpl_dialog_form` |

### chat

| 模板 | 依赖 |
| --- | --- |
| `tpl_chat_thread` | `tpl_chat_thread_list`、`tpl_chat_thread_header`、`tpl_chat_welcome`、`tpl_chat_message`、`tpl_chat_composer` |
| `tpl_chat_thread_header` | `tpl_chat_model_selector` |
| `tpl_chat_thread_list` | `tpl_chat_thread_list_item` |
| `tpl_chat_welcome` | `tpl_chat_suggestions` |
| `tpl_chat_message` | `tpl_chat_message_part`、`tpl_chat_attachment`、`tpl_chat_action_bar`、`tpl_chat_branch_picker` |
| `tpl_chat_message_part` | `tpl_chat_attachment`、`tpl_chat_tool_call`、`tpl_chat_reasoning`、`tpl_chat_sources` |
| `tpl_chat_composer` | `tpl_chat_attachment`、`tpl_chat_model_selector` |

### 动态依赖

以下依赖在运行时才确定，无法写入静态依赖表，需要调用方自行注册：

| 位置 | 动态模板 |
| --- | --- |
| `tpl_shell` | `it.asideTpl`、`it.mainTpl`、`it.panelTpl` |
| `tpl_thread` | `it.headerTpl` |
| `tpl_page` / `tpl_page_toolbar` | `slots.*.tpl`、`slots.toolbarLeft/Right.tpl` |
| `tpl_media_grid` / `tpl_project_grid` / `tpl_design_grid` | `empty.tpl` |
| `tpl_chat_thread` | `slots.threadList/header/message/welcome/composer.tpl` |
| `tpl_app_aside` | `slots.extra.tpl`、`slots.footer.tpl` |

这些插槽模板需要单独传入 `templates`，或用 `registerTemplateSet` 一并注册：

```ts
registerTemplateSet(tpl, ["tpl_page", "my_custom_grid"]);
```

---

## 5. 下游迁移示例

迁移前，每个项目维护一份表，容易出现缺项：

```ts
// 旧写法
const templates = {
  tpl_page_header,
  tpl_page_toolbar,
  tpl_search,
  // 漏了 tpl_action / tpl_pagination
};
for (const [name, source] of Object.entries(templates)) {
  tpl.loadTemplate(name, tpl.compile(source));
}
```

迁移后，只声明入口模板：

```ts
import { registerTemplateSet } from "@funxdata/template/templates";

registerTemplateSet(tpl, ["tpl_page", "tpl_media_grid"]);
```

需要自定义模板时，把它合并进 registry 再注册：

```ts
import { templates, registerTemplateSet } from "@funxdata/template/templates";

registerTemplateSet(
  tpl,
  ["tpl_page", "my_custom_card"],
  { ...templates, my_custom_card: myCustomCardTpl },
);
```

---

## 6. 新增模板时的检查

- [ ] 在 `comps/registry.ts` 的 `templates` 表登记模板；
- [ ] 模板内有新的静态 `include("名字", ...)` 时，同步更新
      `templateDependencies`；
- [ ] 运行 `deno task test`，确认依赖表与源码一致；
- [ ] 页面模板依赖的组件已从 `comps/index.ts` 导出；
- [ ] 动态 include 的模板名写入本文档的「动态依赖」。
