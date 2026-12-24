import type { PageAction, PageBase } from "@/types/page.ts";

/** Taskflow 步骤节点。 */
export type TaskflowStep = {
  /** 业务标识；缺省按序号生成 */
  key?: string;
  /** 插件名称（节点标题；编辑时支持输入搜索） */
  plugin?: string;
  /** 方法选择：该步骤调用的方法/动作 */
  method?: string;
  /** 是否调用 AI */
  useAI?: boolean;
  /** 输入输出参数说明（Markdown，显示在下方编辑区） */
  params?: string;
  /** 预渲染的预览 HTML */
  html?: string;
  /** 画布位置坐标（可选）；输出为 data-x / data-y，由业务层或样式定位 */
  position?: { x: number; y: number };
  disabled?: boolean;
  readOnly?: boolean;
  /** Markdown 编辑区行数，默认 4 */
  rows?: number;
};

/** Taskflow 连线：source -> target，缺省按步骤顺序串联。 */
export type TaskflowEdge = {
  /** 起点步骤 key */
  source: string;
  /** 终点步骤 key */
  target: string;
  label?: string;
};

/** taskflows 画布编辑页数据。 */
export type TaskflowsPageData = PageBase & {
  /** 流程名称；缺省使用 title */
  name?: string;
  /** 流程简介；缺省使用 subtitle */
  description?: string;
  /** 插件候选项，供节点「插件」搜索输入提示（datalist） */
  pluginOptions?: string[];
  /** 方法候选项，供节点「方法选择」下拉；缺省使用内置常用方法 */
  methodOptions?: string[];
  /** 流程步骤节点，数组顺序即默认连线顺序 */
  steps?: TaskflowStep[];
  /** 可选连线；缺省按 steps 顺序串联，传空数组表示不连线 */
  edges?: TaskflowEdge[];
  /** 当前选中的步骤 key；缺省选中第一个步骤 */
  selectedStep?: string;
  /** 页头右侧操作：添加步骤；默认输出，传 false 隐藏或传 PageAction 覆盖 */
  addStepAction?: PageAction | false;
  /** 页头右侧操作：保存；默认输出，传 false 隐藏或传 PageAction 覆盖 */
  saveAction?: PageAction | false;
  /** 页头右侧操作：运行；默认输出，传 false 隐藏或传 PageAction 覆盖 */
  runAction?: PageAction | false;
};

/**
 * taskflows 画布编辑页：流程画布（节点 + 连线层）+ 节点配置面板。
 *
 * 节点配置字段：
 * - 插件：支持输入内容搜索（原生 search + datalist 候选）；
 * - 方法选择：下拉选择 step.method；
 * - 是否调用 AI：复选框 step.useAI；
 * - 输入输出参数说明：Markdown 编辑器（step.params），单独一行。
 *
 * 参考 workflow-builder-template 但做了简化：模板只输出画布结构与数据属性，
 * 不做拖拽/插件/代码生成/执行器；节点位置由 `position` 输出为 `data-x` / `data-y`，
 * 连线层 `<svg data-taskflow-edges>` 与节点由业务层或演示站 `hydrate.ts` 定位和绘制。
 */
export const taskflows_tpl: string = `
<% var slots = it.slots || {}; %>
<% var attrs = function(obj){ if (!obj) return ''; return Object.keys(obj).map(function(k){ return ' ' + k + '="' + String(obj[k]).split(String.fromCharCode(34)).join('&quot;') + '"'; }).join(''); }; %>
<% var renderSlot = function(slot, fallback){ if (!slot) return include(fallback, it); if (slot.html !== undefined) return slot.html; if (slot.tpl) return include(slot.tpl, slot.data || it); return include(fallback, it); }; %>
<%
var escAttr = function(value){ return String(value == null ? '' : value).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split(String.fromCharCode(34)).join('&quot;'); };
var addStepAction = it.addStepAction === false ? null : (it.addStepAction || {
  key: 'add-taskflow-step',
  title: '添加步骤',
  icon: 'icon-plus',
  size: 'sm'
});
var saveAction = it.saveAction === false ? null : (it.saveAction || {
  key: 'save-taskflow',
  title: '保存',
  icon: 'icon-save',
  variant: 'brand',
  size: 'sm'
});
var runAction = it.runAction === false ? null : (it.runAction || {
  key: 'run-taskflow',
  title: '运行',
  size: 'sm'
});
var headerActions = (it.actions || []).slice();
[addStepAction, saveAction, runAction].forEach(function(action){
  if (action) headerActions.push(action);
});
var flowTitle = it.name || it.title || '';
var flowDesc = it.description || it.subtitle || '';
var headerData = Object.assign({}, it, { title: flowTitle, subtitle: flowDesc, actions: headerActions });
var DEFAULT_METHOD_OPTIONS = ['HTTP 请求', 'Webhook', 'SQL 查询', '脚本执行', '消息推送'];
var pluginOptions = (it.pluginOptions || []).filter(function(item){ return typeof item === 'string' && item !== ''; });
var methodOptions = (it.methodOptions && it.methodOptions.length ? it.methodOptions : DEFAULT_METHOD_OPTIONS)
  .filter(function(item){ return typeof item === 'string' && item !== ''; });
var steps = (it.steps || []).map(function(step, index){
  var key = String(step.key || ('step-' + (index + 1)));
  var plugin = step.plugin || '';
  var method = step.method || methodOptions[0] || '';
  var useAI = step.useAI === true;
  var position = step.position && typeof step.position.x === 'number' && typeof step.position.y === 'number' ? step.position : null;
  var methodList = methodOptions.slice();
  if (method && methodList.indexOf(method) === -1) methodList.unshift(method);
  var methodHtml = methodList.map(function(item){
    return '<option value="' + escAttr(item) + '"' + (item === method ? ' selected' : '') + '>' + escAttr(item) + '</option>';
  }).join('');
  var desc = [method, useAI ? 'AI' : ''].filter(function(value){ return !!value; }).join(' · ') || '—';
  var fields = [
    '<div class="row rowcolumn gap-8" data-taskflow-step="' + escAttr(key) + '">',
    '<div class="tpl-taskflow-fields gap-12" data-taskflow-fields="basic">',
    '<label class="tpl-input-row" data-taskflow-field="plugin">',
    '<span class="tpl-input-label">插件</span>',
    '<input class="tpl-input font-size-12" type="search" list="taskflow-plugin-options" name="' + escAttr(key + '-plugin') + '" data-step-field="plugin" value="' + escAttr(plugin) + '" placeholder="搜索或输入插件名称" autocomplete="off">',
    '</label>',
    '<label class="tpl-input-row" data-taskflow-field="method">',
    '<span class="tpl-input-label">方法选择</span>',
    '<select class="tpl-input font-size-12" name="' + escAttr(key + '-method') + '" data-step-field="method">' + methodHtml + '</select>',
    '</label>',
    '<div class="tpl-input-row" data-taskflow-field="useAI">',
    '<span class="tpl-input-label">是否调用 AI</span>',
    '<label class="row align-center gap-8 font-size-12">',
    '<input type="checkbox" name="' + escAttr(key + '-useAI') + '" data-step-field="useAI"' + (useAI ? ' checked' : '') + '>',
    '<span>调用 AI</span>',
    '</label>',
    '</div>',
    '</div>',
    '<div class="tpl-taskflow-fields gap-12" data-taskflow-fields="content">',
    '<div class="tpl-input-row" data-taskflow-field="params">',
    '<span class="tpl-input-label">输入输出参数说明（Markdown）</span>',
    include("tpl_markdown_editor", {
      name: key + '-params',
      value: step.params || '',
      preview: step.html || '',
      placeholder: '说明这个步骤的输入参数与输出结果',
      rows: step.rows || 4,
      readOnly: step.readOnly
    }),
    '</div>',
    '</div>',
    '</div>'
  ].join('');
  return {
    key: key,
    name: plugin || '未选择插件',
    desc: desc,
    index: index + 1,
    disabled: !!step.disabled,
    position: position,
    fields: fields
  };
});
var selectedKey = '';
if (it.selectedStep) {
  steps.forEach(function(step){ if (step.key === it.selectedStep) selectedKey = step.key; });
}
if (!selectedKey && steps.length) selectedKey = steps[0].key;
var flowEdges = (it.edges !== undefined && it.edges !== null) ? it.edges : steps.slice(1).map(function(step, index){
  return { source: steps[index].key, target: step.key };
});
%>
<div class="tpl-page" data-page="taskflows"<%~ attrs(it.pageAttrs) %>>
  <% if (slots.header) { %>
    <%~ renderSlot(slots.header, "tpl_page_header") %>
  <% } else { %>
    <%~ include("tpl_page_header", headerData) %>
  <% } %>
  <% if (pluginOptions.length) { %>
    <datalist id="taskflow-plugin-options">
      <% pluginOptions.forEach(function(item){ %><option value="<%= item %>"></option><% }) %>
    </datalist>
  <% } %>

  <div class="tpl-page-body"<%~ attrs(it.bodyAttrs) %>>
    <% if (slots.body) { %>
      <%~ renderSlot(slots.body, "tpl_page_body") %>
    <% } else { %>
      <div class="tpl-taskflow-editor" data-taskflow-editor>
        <section class="tpl-page-section tpl-taskflow-canvas-panel">
          <%~ include("tpl_section_header", { title: "流程画布", extra: "共 " + steps.length + " 个步骤 · 点击节点编辑" }) %>
          <div class="tpl-taskflow-canvas" data-taskflow-canvas data-taskflow-selected="<%= selectedKey %>">
            <svg class="tpl-taskflow-edges" data-taskflow-edges aria-hidden="true"></svg>
            <div class="tpl-taskflow-nodes">
              <% steps.forEach(function(step){ %>
                <div class="tpl-taskflow-node<%= step.key === selectedKey ? ' select' : '' %>"
                     data-taskflow-node="<%= step.key %>"
                     data-step-index="<%= step.index %>"<% if (step.position) { %> data-x="<%= step.position.x %>" data-y="<%= step.position.y %>"<% } %>
                     role="button"
                     tabindex="0"<% if (step.disabled) { %> aria-disabled="true"<% } %>>
                  <div class="row align-center justify-between gap-8">
                    <span class="font-size-12 color-gray-500">#<span data-role="node-index"><%= step.index %></span></span>
                    <button class="vg-btn btn-icons btn-size-sm" type="button"
                            data-action="delete-taskflow-step" data-key="<%= step.key %>"
                            title="删除" aria-label="删除">
                      <i class="vg-icon icon-close color-error" aria-hidden="true"></i>
                    </button>
                  </div>
                  <p class="font-weight-lg font-size-12" data-role="node-name"><%= step.name %></p>
                  <p class="font-size-12 color-gray-500" data-role="node-desc"><%= step.desc %></p>
                  <span class="tpl-taskflow-port" data-port="in" aria-hidden="true"></span>
                  <span class="tpl-taskflow-port" data-port="out" aria-hidden="true"></span>
                </div>
              <% }) %>
            </div>
            <% if (!steps.length) { %>
              <%~ include("tpl_page_empty", { empty: it.empty || { title: "暂无步骤", description: "点击右上角「添加步骤」开始配置流程" } }) %>
            <% } %>
            <div data-taskflow-edge-list hidden>
              <% ;(flowEdges || []).forEach(function(edge){ %>
                <span class="tpl-taskflow-edge" data-taskflow-edge
                      data-source="<%= edge.source %>" data-target="<%= edge.target %>"<% if (edge.label) { %> data-label="<%= edge.label %>"<% } %> hidden></span>
              <% }) %>
            </div>
          </div>
        </section>

        <section class="tpl-page-section tpl-taskflow-panel" data-taskflow-panel>
          <% if (steps.length) { %>
            <% steps.forEach(function(step){ %>
              <div class="tpl-taskflow-step-panel" data-taskflow-panel-step="<%= step.key %>"<%= step.key === selectedKey ? '' : ' hidden' %>>
                <div class="tpl-page-section-header">
                  <h6 class="tpl-page-section-title">节点配置</h6>
                  <span class="tpl-page-section-extra">步骤 <%= step.index %></span>
                </div>
                <%~ step.fields %>
              </div>
            <% }) %>
          <% } else { %>
            <%~ include("tpl_page_empty", { empty: { title: "未选择步骤", description: "添加步骤后可在此编辑节点配置" } }) %>
          <% } %>
        </section>
      </div>
    <% } %>
  </div>
</div>
`;
