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
