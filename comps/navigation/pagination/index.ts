/** 分页模板：总数、总页数与当前页。 */
export const pagination: string = `
<div class="number">
    <span>共<span id="pagination_total"><%= it.total %></span>个</span>
    <div class="vg-paginations-pages pcol-8">
        <button class="vg-paginations-btn<%= it.amount === 1 || it.num === 1 ? ' disabled' : '' %>"
                id="pagination_front"
                type="button"
                <%= it.amount === 1 || it.num === 1 ? 'disabled' : '' %>>
            <i class="vg-icon icon-left"></i>
        </button>
        <input type="number" id="pagination_input" value="<%= it.num %>">
        <button class="vg-paginations-btn<%= it.amount === 1 || it.num === it.amount ? ' disabled' : '' %>"
                id="pagination_behind"
                type="button"
                <%= it.amount === 1 || it.num === it.amount ? 'disabled' : '' %>>
            <i class="vg-icon icon-right"></i>
        </button>
    </div>
    <span class="number">合计<span id="pagination_amount"><%= it.amount %></span>页</span>
</div>
`;

/**
 * 分页模板的注册名。
 *
 * `tpl_page_toolbar` 与 `list_tpl` 通过 `include("tpl_pagination", ...)` 引用，
 * 因此注册名必须与模板本体一起导出，避免下游只拿到 `pagination` 而报模板缺失。
 */
export const tpl_pagination: string = pagination;
