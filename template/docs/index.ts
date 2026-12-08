import type { PageBase } from "@/types/page.ts";

/** 文档条目。 */
export type DocItem = {
  name: string;
  desc: string;
  /** 对应源码路径或模板名 */
  path?: string;
};

/** 文档区块。 */
export type DocSection = {
  key: string;
  title: string;
  extra?: string;
  items: DocItem[];
};

/** 文档页数据。 */
export type DocsPageData = PageBase & {
  sections: DocSection[];
};

/**
 * 模板文档页
 *
 * 使用 stylesheet 文档站的 `doc-*` 布局（顶部导航 + 左侧分类 + 右侧内容），
 * 数据按 guide / ele / comps / template 四类组织。
 * 页面样式来自 `funxdocs.css` 与 `funxmark.css`。
 */
export const docs_tpl: string = `
<header class="doc-header">
  <div class="doc-header-inner">
    <div class="doc-header-bar">
      <a class="doc-brand" href="#docs">
        <span class="doc-brand-badge">TPL</span>
        <span>@funxdata/template</span>
      </a>
      <div class="doc-header-right">
        <nav class="doc-nav">
          <% it.sections.forEach(function(section, index){ %>
            <a href="#doc-<%= section.key %>"
               data-nav="<%= section.key %>"
               class="<%= index === 0 ? 'is-active' : '' %>"><%= section.key %></a>
          <% }) %>
        </nav>
      </div>
    </div>
  </div>
</header>

<div class="doc-shell">
  <aside class="doc-aside">
    <div class="doc-aside-groups">
      <% it.sections.forEach(function(section){ %>
        <div class="doc-aside-group">
          <p class="doc-aside-group-title"><%= section.title %></p>
          <ul class="doc-aside-list">
            <% section.items.forEach(function(item, index){ %>
              <li>
                <a class="doc-aside-link" href="#doc-<%= section.key %>-<%= index %>"><%= item.name %></a>
              </li>
            <% }) %>
          </ul>
        </div>
      <% }) %>
    </div>
  </aside>

  <main class="doc-main">
    <div class="doc-content">
      <div class="markdown-body">
        <h1><%= it.title %></h1>
        <% if (it.subtitle) { %><p><%= it.subtitle %></p><% } %>

        <% it.sections.forEach(function(section){ %>
          <section id="doc-<%= section.key %>">
            <h2><%= section.title %></h2>
            <% if (section.extra) { %><p><%= section.extra %></p><% } %>

            <% section.items.forEach(function(item, index){ %>
              <article id="doc-<%= section.key %>-<%= index %>">
                <h3><%= item.name %></h3>
                <p><%= item.desc %></p>
                <% if (item.path) { %>
                  <p><code><%= item.path %></code></p>
                <% } %>
              </article>
            <% }) %>
          </section>
        <% }) %>
      </div>
    </div>
  </main>
</div>
`;
