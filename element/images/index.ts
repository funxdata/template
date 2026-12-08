import type { ImagePreviewData } from "./types.ts";

/**
 * 图片预览层：`vg-image-preview`。
 * 关闭、缩放、切换由行为层通过 `data-image-action` 绑定。
 */
export const tpl_image_preview = `
<% var images = it.images || (it.src ? [{ src: it.src, alt: it.alt, title: it.title }] : []); %>
<% var current = images[it.index || 0] || {}; %>
<div class="vg-image-preview<%= it.open ? '' : ' hidden' %>" role="dialog" aria-modal="true" aria-label="<%= it.title || '图片预览' %>">
  <div class="vg-image-preview-close"
       data-image-action="close"
       role="button"
       tabindex="0"
       aria-label="关闭">×</div>

  <div class="vg-image-preview-img">
    <% if (it.pdf) { %>
      <div class="vg-pdf"><%~ it.pdfContent || '' %></div>
    <% } else { %>
      <img src="<%= current.src || '' %>" alt="<%= current.alt || current.title || '' %>">
    <% } %>
  </div>

  <div class="vg-image-preview-btn">
    <span class="reduce" data-image-action="zoom-out" role="button" tabindex="0" aria-label="缩小">−</span>
    <span class="increase" data-image-action="zoom-in" role="button" tabindex="0" aria-label="放大">+</span>
    <% if (images.length > 1) { %>
      <span data-image-action="prev" role="button" tabindex="0" aria-label="上一张">‹</span>
      <span data-image-action="next" role="button" tabindex="0" aria-label="下一张">›</span>
    <% } %>
  </div>

  <% if (it.sidebar) { %>
    <aside class="vg-image-preview-aside">
      <div class="vg-image-preview-aside-header"><%= current.title || it.title || '图片信息' %></div>
      <div class="vg-image-preview-aside-body">
        <div class="text-item">
          <p class="title">说明</p>
          <p class="space"><%= it.sidebar %></p>
        </div>
      </div>
    </aside>
  <% } %>
</div>
`;

export type { ImagePreviewData, ImagePreviewItem } from "./types.ts";
