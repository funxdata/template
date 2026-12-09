import { selecttpl } from "./tpl.ts"
import type { selecttpltype,select_option_type,callback } from "./types.ts"
import { getTpl } from "../../utils/tpl.ts";
/** 渲染下拉选择并绑定选择回调。 */
export const select_option:select_option_type = async (node:HTMLElement,cfg_data:selecttpltype,cb:callback)=>{
    node.innerHTML = await getTpl().renderString(selecttpl,cfg_data)
    const content =   node.querySelector(".vg-dropdowns-content")  as HTMLElement;
    const select_btn = node.querySelector(".vg-dropdowns-title") as HTMLElement;
    const title_p = select_btn.querySelector("p") as HTMLElement;
    const title_i = select_btn.querySelector("i") as HTMLElement;
    const select_items = content.querySelectorAll<HTMLElement>(".vg-dropdowns-li");
    select_btn.onclick= ()=>{
        content.classList.toggle("hide");
        title_i.classList.toggle("icon-down");
        title_i.classList.toggle("icon-up");
    }
    // 绑定事件
    for (let index = 0; index < select_items.length; index++) {
        const select_item = select_items[index];
        select_item.onclick = ()=>{
            const uuid = select_item.dataset.uuid ?? "";
            title_p.innerText = select_item.innerText;
            title_i.classList.toggle("icon-down");
            title_i.classList.toggle("icon-up");
            content.classList.toggle("hide");
            cb(uuid)
        }
    }
}