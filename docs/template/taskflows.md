# taskflows 任务流编辑（画布）

`template/taskflows/index.ts` 提供 `taskflows_tpl`：流程画布 + 节点配置面板。

参考 Vercel 的 workflow-builder-template 与 Workflow Builder AI Studio，但做了简化：

- 第一个区块就是 **canvas 画布**，展示流程节点与连线；
- 去掉流程信息/简介表单区块，流程名称与简介只在页头显示；
- 节点配置面板在画布下方：插件、方法选择、是否调用 AI 排成一排，输入输出参数说明单独一行；
- 整体尺寸紧凑；不做拖拽、插件系统、代码生成、执行器与 AI 生成；
- 模板只输出画布结构、节点与 `data-*` 契约，节点定位与 SVG 连线由业务层或演示站处理。

## 数据

```ts
{
  title: string;                // 流程名称（页头主标题）
  subtitle?: string;            // 流程简介（页头副标题）
  name?: string;                // 可覆盖 title
  description?: string;         // 可覆盖 subtitle
  actions?: PageAction[];       // 页头额外操作，与默认按钮合并
  addStepAction?: PageAction | false; // 默认「添加步骤」（sm），传 false 隐藏
  saveAction?: PageAction | false;    // 默认「保存」（sm + brand），传 false 隐藏
  runAction?: PageAction | false;     // 默认「运行」（sm），传 false 隐藏
  pluginOptions?: string[];     // 插件候选，供「插件」搜索输入提示（datalist）
  methodOptions?: string[];     // 方法候选；缺省 HTTP 请求 / Webhook / SQL 查询 / 脚本执行 / 消息推送
  selectedStep?: string;        // 当前选中的步骤 key；缺省选中第一个步骤
  steps?: Array<{
    key?: string;               // 缺省按序号生成 step-1、step-2…
    plugin?: string;            // 插件名称（节点标题）
    method?: string;            // 方法选择
    useAI?: boolean;            // 是否调用 AI
    params?: string;            // 输入输出参数说明（Markdown）
    html?: string;              // 预渲染的预览 HTML
    position?: { x: number; y: number }; // 画布坐标，输出为 data-x / data-y
    disabled?: boolean;
    readOnly?: boolean;
    rows?: number;              // Markdown 编辑区行数，默认 4
  }>;
  edges?: Array<{               // 可选连线；缺省按 steps 顺序串联，传 [] 不连线
    source: string;             // 起点步骤 key
    target: string;             // 终点步骤 key
    label?: string;
  }>;
  empty?: { title?: string; description?: string; icon?: string };
}
```

## 画布与节点配置

| 结构 / 属性 | 说明 |
| --- | --- |
| `[data-taskflow-editor]` | 画布 + 节点配置的编辑器根容器（`.tpl-taskflow-editor`） |
| `[data-taskflow-canvas]` | 流程画布容器（第一块）；`data-taskflow-selected` 记录当前选中步骤 key |
| `[data-taskflow-edges]` | SVG 连线层（`.tpl-taskflow-edges`），业务层把 `<path>` 画在这里 |
| `[data-taskflow-nodes]` | 节点层容器 |
| `[data-taskflow-node="key"]` | 流程节点卡片（`.tpl-taskflow-node`，选中追加 `select`） |
| `data-step-index` | 节点序号 |
| `data-x` / `data-y` | 步骤带 `position` 时输出，供业务层定位节点 |
| `[data-port="in" / "out"]` | 节点左右连接端口（`.tpl-taskflow-port`） |
| `[data-taskflow-edge]` | 隐藏的连线描述元素，含 `data-source` / `data-target` / `data-label` |
| `[data-taskflow-panel]` | 画布下方的节点配置面板 |
| `[data-taskflow-panel-step="key"]` | 单个步骤的编辑面板，未选中时带 `hidden` |
| `[data-taskflow-fields="basic"]` | 基本字段行（`.tpl-taskflow-fields gap-12`，字段间距 12px）：插件、方法选择、是否调用 AI 排成一排 |
| `[data-taskflow-fields="content"]` | 参数说明行（`.tpl-taskflow-fields gap-12`）：Markdown 编辑器单独一行 |
| `[data-taskflow-field="plugin" / "method" / "useAI" / "params"]` | 字段列 |
| `#taskflow-plugin-options` | `pluginOptions` 生成的 `datalist`，供插件搜索输入过滤 |

节点内部还提供 `data-role="node-name"` / `node-desc` / `node-index`，方便业务层在编辑字段
变化时同步节点卡片（节点标题显示插件名，desc 显示 `方法 · AI`）。

画布布局约定：

- 模板输出 `position` 对应的 `data-x` / `data-y`，不写内联样式；
- 业务层可以按 `data-x` / `data-y` 绝对定位节点，并按 `[data-taskflow-edge]` 的
  source / target 在 `[data-taskflow-edges]` 中绘制 SVG 连线；
- 演示站 `src/hydrate.ts` 采用紧凑尺寸：较小的节点卡片、画布高度与输入控件，
  节点配置字段在画布下方横向排列；
- 连线节点间的路径使用 `.tpl-taskflow-edge` 类，`data-label` 可选用于连线标签。

## 默认操作

| 按钮 | `data-action` | 说明 |
| --- | --- | --- |
| 添加步骤 | `add-taskflow-step` | 页头右侧；`icon-plus`，`size: sm` |
| 保存 | `save-taskflow` | 页头右侧；`icon-save` + `brand` 变体，`size: sm` |
| 运行 | `run-taskflow` | 页头右侧；`size: sm` |
| 删除步骤 | `delete-taskflow-step` | 节点卡片右上角的 x 图标；`data-key` 为步骤 key |

`addStepAction` / `saveAction` / `runAction` 传 `false` 可隐藏，传 `PageAction` 可覆盖。

## 编辑字段

节点配置面板（`[data-taskflow-step="key"]`）内的字段：

- **插件**：`data-step-field="plugin"`，`type="search"` + `list="taskflow-plugin-options"`；
  候选项由 `pluginOptions` 生成，支持输入内容过滤搜索，也可输入任意插件名；
- **方法选择**：`data-step-field="method"`，原生 `select`，选项来自 `methodOptions`，
  缺省内置 `HTTP 请求 / Webhook / SQL 查询 / 脚本执行 / 消息推送`；
- **是否调用 AI**：`data-step-field="useAI"`，原生 `checkbox`；
- **输入输出参数说明**：`tpl_markdown_editor`（`data-step-field="params"`），默认 4 行，
  在第二个字段行 `[data-taskflow-fields="content"]` 中单独一行。

插件、方法选择、是否调用 AI 排成一排；输入输出参数说明单独一行占满宽度。

## 用法

```ts
import { taskflows_tpl } from "@funxdata/template/uitpl";

const html = await tpl.renderStringAsync(taskflows_tpl, {
  title: "新客欢迎流程",
  subtitle: "用户注册后自动发送欢迎邮件",
  pluginOptions: ["用户注册", "发送欢迎邮件", "数据库查询"],
  methodOptions: ["Webhook", "消息推送", "SQL 查询"],
  steps: [
    {
      key: "trigger-signup",
      plugin: "用户注册",
      method: "Webhook",
      useAI: false,
      position: { x: 16, y: 72 },
      params: "# 输入输出参数\n\n- 输入：`user.signup`",
    },
    {
      key: "send-welcome",
      plugin: "发送欢迎邮件",
      method: "消息推送",
      useAI: true,
      position: { x: 216, y: 72 },
      params: "# 输入输出参数\n\n- 输入：`email`\n- 输出：`message_id`",
    },
  ],
  edges: [{ source: "trigger-signup", target: "send-welcome" }],
});
```

## 效果

```html
<div class="tpl-page" data-page="taskflows">
  <header class="tpl-page-header">
    <div class="tpl-page-heading">
      <h5 class="tpl-page-title">新客欢迎流程</h5>
      <p class="tpl-page-subtitle">用户注册后自动发送欢迎邮件</p>
    </div>
    <div class="tpl-page-actions">
      <button class="vg-btn btn-size-sm" type="button" data-action="add-taskflow-step">
        <i class="vg-icon icon-plus"></i><span>添加步骤</span>
      </button>
      <button class="vg-btn btn-size-sm btn-type-brand" type="button" data-action="save-taskflow">
        <i class="vg-icon icon-save"></i><span>保存</span>
      </button>
      <button class="vg-btn btn-size-sm" type="button" data-action="run-taskflow">
        <span>运行</span>
      </button>
    </div>
  </header>
  <datalist id="taskflow-plugin-options">
    <option value="用户注册"></option>
    <option value="发送欢迎邮件"></option>
    <option value="数据库查询"></option>
  </datalist>
  <div class="tpl-page-body">
    <div class="tpl-taskflow-editor" data-taskflow-editor>
      <section class="tpl-page-section tpl-taskflow-canvas-panel">
        <div class="tpl-page-section-header">
          <h6 class="tpl-page-section-title">流程画布</h6>
          <span class="tpl-page-section-extra">共 2 个步骤 · 点击节点编辑</span>
        </div>
        <div class="tpl-taskflow-canvas" data-taskflow-canvas data-taskflow-selected="trigger-signup">
          <svg class="tpl-taskflow-edges" data-taskflow-edges aria-hidden="true"></svg>
          <div class="tpl-taskflow-nodes">
            <div class="tpl-taskflow-node select" data-taskflow-node="trigger-signup"
                 data-step-index="1" data-x="16" data-y="72"
                 role="button" tabindex="0">
              <div class="row align-center justify-between gap-8">
                <span class="font-size-12 color-gray-500">#<span data-role="node-index">1</span></span>
                <button class="vg-btn btn-icons btn-size-sm" type="button"
                        data-action="delete-taskflow-step" data-key="trigger-signup" title="删除" aria-label="删除">
                  <i class="vg-icon icon-close color-error" aria-hidden="true"></i>
                </button>
              </div>
              <p class="font-weight-lg font-size-12" data-role="node-name">用户注册</p>
              <p class="font-size-12 color-gray-500" data-role="node-desc">Webhook</p>
              <span class="tpl-taskflow-port" data-port="in" aria-hidden="true"></span>
              <span class="tpl-taskflow-port" data-port="out" aria-hidden="true"></span>
            </div>
            <div class="tpl-taskflow-node" data-taskflow-node="send-welcome"
                 data-step-index="2" data-x="216" data-y="72"
                 role="button" tabindex="0">
              <div class="row align-center justify-between gap-8">
                <span class="font-size-12 color-gray-500">#<span data-role="node-index">2</span></span>
                <button class="vg-btn btn-icons btn-size-sm" type="button"
                        data-action="delete-taskflow-step" data-key="send-welcome" title="删除" aria-label="删除">
                  <i class="vg-icon icon-close color-error" aria-hidden="true"></i>
                </button>
              </div>
              <p class="font-weight-lg font-size-12" data-role="node-name">发送欢迎邮件</p>
              <p class="font-size-12 color-gray-500" data-role="node-desc">消息推送 · AI</p>
              <span class="tpl-taskflow-port" data-port="in" aria-hidden="true"></span>
              <span class="tpl-taskflow-port" data-port="out" aria-hidden="true"></span>
            </div>
          </div>
          <div data-taskflow-edge-list hidden>
            <span class="tpl-taskflow-edge" data-taskflow-edge
                  data-source="trigger-signup" data-target="send-welcome" hidden></span>
          </div>
        </div>
      </section>

      <section class="tpl-page-section tpl-taskflow-panel" data-taskflow-panel>
        <div class="tpl-taskflow-step-panel" data-taskflow-panel-step="trigger-signup">
          <div class="tpl-page-section-header">
            <h6 class="tpl-page-section-title">节点配置</h6>
            <span class="tpl-page-section-extra">步骤 1</span>
          </div>
          <div class="row rowcolumn gap-8" data-taskflow-step="trigger-signup">
            <div class="tpl-taskflow-fields" data-taskflow-fields="basic">
              <label class="tpl-input-row" data-taskflow-field="plugin">
                <span class="tpl-input-label">插件</span>
                <input class="tpl-input font-size-12" type="search" list="taskflow-plugin-options"
                       name="trigger-signup-plugin" data-step-field="plugin" value="用户注册"
                       placeholder="搜索或输入插件名称" autocomplete="off">
              </label>
              <label class="tpl-input-row" data-taskflow-field="method">
                <span class="tpl-input-label">方法选择</span>
                <select class="tpl-input font-size-12" name="trigger-signup-method" data-step-field="method">
                  <option value="Webhook" selected>Webhook</option>
                  <option value="消息推送">消息推送</option>
                  <option value="SQL 查询">SQL 查询</option>
                </select>
              </label>
              <div class="tpl-input-row" data-taskflow-field="useAI">
                <span class="tpl-input-label">是否调用 AI</span>
                <label class="row align-center gap-8 font-size-12">
                  <input type="checkbox" name="trigger-signup-useAI" data-step-field="useAI">
                  <span>调用 AI</span>
                </label>
              </div>
            </div>
            <div class="tpl-taskflow-fields" data-taskflow-fields="content">
              <div class="tpl-input-row" data-taskflow-field="params">
                <span class="tpl-input-label">输入输出参数说明（Markdown）</span>
                <div class="row rowcolumn gap-8" data-markdown-editor>
                  <div class="tpl-tabs" role="tablist">
                    <button class="tpl-tabs-item is-active" type="button" role="tab" data-tab="edit" aria-selected="true">编辑</button>
                    <button class="tpl-tabs-item" type="button" role="tab" data-tab="preview" aria-selected="false">预览</button>
                  </div>
                  <div data-md-pane="edit">
                    <div class="vg-textarea">
                      <textarea class="vg-textarea-value" rows="4" data-md-input># 输入输出参数&#10;&#10;- 输入：user.signup</textarea>
                    </div>
                  </div>
                  <div class="markdown-body" data-md-pane="preview" data-md-preview hidden></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="tpl-taskflow-step-panel" data-taskflow-panel-step="send-welcome" hidden>
          <div class="tpl-page-section-header">
            <h6 class="tpl-page-section-title">节点配置</h6>
            <span class="tpl-page-section-extra">步骤 2</span>
          </div>
          <div class="row rowcolumn gap-8" data-taskflow-step="send-welcome">
            <div class="tpl-taskflow-fields" data-taskflow-fields="basic">
              <label class="tpl-input-row" data-taskflow-field="plugin">
                <span class="tpl-input-label">插件</span>
                <input class="tpl-input font-size-12" type="search" list="taskflow-plugin-options"
                       name="send-welcome-plugin" data-step-field="plugin" value="发送欢迎邮件"
                       placeholder="搜索或输入插件名称" autocomplete="off">
              </label>
              <label class="tpl-input-row" data-taskflow-field="method">
                <span class="tpl-input-label">方法选择</span>
                <select class="tpl-input font-size-12" name="send-welcome-method" data-step-field="method">
                  <option value="Webhook">Webhook</option>
                  <option value="消息推送" selected>消息推送</option>
                  <option value="SQL 查询">SQL 查询</option>
                </select>
              </label>
              <div class="tpl-input-row" data-taskflow-field="useAI">
                <span class="tpl-input-label">是否调用 AI</span>
                <label class="row align-center gap-8 font-size-12">
                  <input type="checkbox" name="send-welcome-useAI" data-step-field="useAI" checked>
                  <span>调用 AI</span>
                </label>
              </div>
            </div>
            <div class="tpl-taskflow-fields" data-taskflow-fields="content">
              <div class="tpl-input-row" data-taskflow-field="params">
                <span class="tpl-input-label">输入输出参数说明（Markdown）</span>
                <div class="row rowcolumn gap-8" data-markdown-editor>
                  <div class="tpl-tabs" role="tablist">
                    <button class="tpl-tabs-item is-active" type="button" role="tab" data-tab="edit" aria-selected="true">编辑</button>
                    <button class="tpl-tabs-item" type="button" role="tab" data-tab="preview" aria-selected="false">预览</button>
                  </div>
                  <div data-md-pane="edit">
                    <div class="vg-textarea">
                      <textarea class="vg-textarea-value" rows="4" data-md-input># 输入输出参数&#10;&#10;- 输入：email&#10;- 输出：message_id</textarea>
                    </div>
                  </div>
                  <div class="markdown-body" data-md-pane="preview" data-md-preview hidden></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
</div>
```

点击代码块上方的「预览 /taskflows」按钮查看画布效果；「插件」输入框带有 datalist 候选，
可按输入内容过滤；「方法选择」和「是否调用 AI」变化会同步到节点卡片。
